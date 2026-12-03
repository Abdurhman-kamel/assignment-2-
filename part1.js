const path = require("path");
const fs = require("fs");
const EventEmitter = require("events");
const os = require("os");
const zlib = require("zlib");
const { pipeline } = require("stream");

// 1
function logCurrentPath() {
  console.log({ File: __filename, Dir: __dirname });
}

// 2
function getFileName(filePath) {
  return path.basename(filePath);
}

// 3
function buildPath(obj) {
  return path.format(obj);
}

// 4
function getExtension(filePath) {
  return path.extname(filePath);
}

// 5
function parsePath(filePath) {
  const parsed = path.parse(filePath);
  return { Name: parsed.name, Ext: parsed.ext };
}

// 6
function isAbsolutePath(filePath) {
  return path.isAbsolute(filePath);
}

// 7
function joinPaths(...parts) {
  return path.join(...parts);
}

// 8
function resolvePath(relPath) {
  return path.resolve(relPath);
}

// 9
function joinTwo(p1, p2) {
  return path.join(p1, p2);
}

// 10
function deleteFile(filePath) {
  fs.unlink(filePath, (err) => {
    if (err) return console.log(err.message);
    console.log(`The ${path.basename(filePath)} is deleted.`);
  });
}

// 11
function createFolder(folderPath) {
  fs.mkdirSync(folderPath, { recursive: true });
  return "Success";
}

// 12 & 13
const emitter = new EventEmitter();

emitter.on("start", () => {
  console.log("Welcome event triggered!");
});

emitter.on("login", (username) => {
  console.log(`User logged in: ${username}`);
});

// 14
function readFileSyncExample(filePath) {
  const content = fs.readFileSync(filePath, "utf8");
  console.log(`the file content => "${content}"`);
}

// 15
function writeFileAsyncExample(filePath, content) {
  fs.writeFile(filePath, content, "utf8", (err) => {
    if (err) return console.log(err.message);
  });
}

// 16
function checkExists(targetPath) {
  return fs.existsSync(targetPath);
}

// 17
function getSystemInfo() {
  return { Platform: os.platform(), Arch: os.arch() };
}

// 18
function readChunks(filePath) {
  const stream = fs.createReadStream(filePath, "utf8");
  stream.on("data", (chunk) => {
    console.log(chunk);
  });
}

// 19
function copyWithStreams(src, dest) {
  const readStream = fs.createReadStream(src);
  const writeStream = fs.createWriteStream(dest);
  readStream.pipe(writeStream);
  writeStream.on("finish", () => {
    console.log("File copied using streams");
  });
}

// 20
function compressFile(src, dest) {
  pipeline(
    fs.createReadStream(src),
    zlib.createGzip(),
    fs.createWriteStream(dest),
    (err) => {
      if (err) console.log(err.message);
    }
  );
}