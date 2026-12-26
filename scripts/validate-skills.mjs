import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const skillsRoot = path.join(repositoryRoot, '.agents', 'skills');
const errors = [];
let checkedSkills = 0;
let checkedLinks = 0;

function addError(filePath, message) {
  errors.push(`${path.relative(repositoryRoot, filePath)}: ${message}`);
}

function parseFrontmatter(markdown, filePath, skillName) {
  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) {
    addError(filePath, 'expected YAML frontmatter delimited by ---');
    return;
  }

  const lines = match[1].split(/\r?\n/);
  for (const field of ['name', 'description']) {
    const entries = lines.filter((line) => new RegExp(`^${field}\\s*:`).test(line));
    if (entries.length !== 1) {
      addError(filePath, `expected exactly one single-line ${field} field`);
      continue;
    }

    const value = entries[0].replace(new RegExp(`^${field}\\s*:\\s*`), '').trim();
    if (!value) {
      addError(filePath, `${field} must not be empty`);
      continue;
    }

    if (field === 'name') {
      const normalizedName = value.replace(/^(?:"(.*)"|'(.*)')$/, '$1$2');
      if (normalizedName !== skillName) {
        addError(filePath, `name must match its folder (${skillName})`);
      }
      if (normalizedName.length > 64 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(normalizedName)) {
        addError(filePath, 'name must be lowercase kebab-case and at most 64 characters');
      }
    } else if (value.length > 1024) {
      addError(filePath, 'description must be at most 1024 characters');
    }
  }
}

function removeCode(text) {
  const output = [];
  let fence = null;

  for (const line of text.split(/\r?\n/)) {
    const fenceMatch = line.match(/^\s{0,3}(`{3,}|~{3,})/);
    if (fenceMatch) {
      const marker = fenceMatch[1];
      if (!fence) {
        fence = { character: marker[0], length: marker.length };
      } else if (marker[0] === fence.character && marker.length >= fence.length) {
        fence = null;
      }
      continue;
    }
    if (!fence) output.push(line.replace(/(`+).*?\1/g, ''));
  }

  return output.join('\n');
}

function markdownTargets(markdown) {
  const text = removeCode(markdown);
  const targets = [];
  const inlineLink = /!?\[[^\]]*\]\(\s*(<[^>]+>|(?:\\.|[^\s)])+)/g;
  const referenceDefinition = /^\s{0,3}\[[^\]]+\]:\s*(<[^>]+>|\S+)/gm;

  for (const match of text.matchAll(inlineLink)) targets.push(match[1]);
  for (const match of text.matchAll(referenceDefinition)) targets.push(match[1]);
  return targets;
}

async function markdownFiles(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await markdownFiles(entryPath));
    else if (entry.isFile() && entry.name.toLowerCase().endsWith('.md')) files.push(entryPath);
  }
  return files;
}

async function validateLocalLink(target, markdownFile, skillDirectory) {
  let destination = target;
  if (destination.startsWith('<') && destination.endsWith('>')) {
    destination = destination.slice(1, -1);
  }
  destination = destination.replace(/\\([()\\])/g, '$1').trim();

  if (!destination || destination.startsWith('#') || destination.startsWith('//') || /^[a-z][a-z\d+.-]*:/i.test(destination)) {
    return;
  }

  const pathname = destination.split(/[?#]/, 1)[0];
  if (!pathname) return;

  let decodedPath;
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch {
    addError(markdownFile, `link has invalid percent encoding: ${target}`);
    return;
  }

  const resolvedPath = path.resolve(path.dirname(markdownFile), decodedPath);
  const relativePath = path.relative(skillDirectory, resolvedPath);
  if (relativePath === '..' || relativePath.startsWith(`..${path.sep}`) || path.isAbsolute(relativePath)) {
    addError(markdownFile, `local link escapes its skill folder: ${target}`);
    return;
  }

  try {
    await stat(resolvedPath);
    checkedLinks += 1;
  } catch {
    addError(markdownFile, `local link target does not exist: ${target}`);
  }
}

try {
  const skillEntries = await readdir(skillsRoot, { withFileTypes: true });
  const skillDirectories = skillEntries.filter((entry) => entry.isDirectory());
  if (skillDirectories.length === 0) {
    throw new Error('no skill directories found under .agents/skills');
  }

  for (const skillEntry of skillDirectories) {
    checkedSkills += 1;
    const skillDirectory = path.join(skillsRoot, skillEntry.name);
    const skillFile = path.join(skillDirectory, 'SKILL.md');

    let skillMarkdown;
    try {
      skillMarkdown = await readFile(skillFile, 'utf8');
    } catch {
      addError(skillFile, 'required SKILL.md is missing or unreadable');
      continue;
    }

    parseFrontmatter(skillMarkdown, skillFile, skillEntry.name);
    for (const markdownFile of await markdownFiles(skillDirectory)) {
      const markdown = markdownFile === skillFile ? skillMarkdown : await readFile(markdownFile, 'utf8');
      for (const target of markdownTargets(markdown)) {
        await validateLocalLink(target, markdownFile, skillDirectory);
      }
    }
  }
} catch (error) {
  console.error(`Validation could not run: ${error.message}`);
  process.exitCode = 1;
}

if (errors.length > 0) {
  console.error(`Found ${errors.length} issue(s) across ${checkedSkills} skill(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else if (process.exitCode !== 1) {
  console.log(`Validated ${checkedSkills} skill(s) and ${checkedLinks} local Markdown link(s).`);
}
