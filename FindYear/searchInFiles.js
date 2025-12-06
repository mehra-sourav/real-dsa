/**
 * Year Finder CLI - Binary Search Implementation
 * Searches for a specific "Number of people" value across yearly/monthly data files
 * using efficient file streaming and binary search algorithm.
 *
 * Folder structure expected:
 * data/
 *   1001/
 *     January.txt
 *     February.txt
 *   1002/
 *     ...
 */

const fs = require("fs");
const path = require("path");
const readline = require("readline");

/** Base directory containing year folders with monthly data files */
const ROOT_DATA_DIR = "./data";

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/**
 * Generates complete list of expected file paths: ["1001/January.txt", "1001/February.txt", ...]
 * Assumes each year folder contains all 12 months.
 * @returns {string[]} Array of file paths sorted chronologically
 */
const getYearMonthList = () => {
  // Step 1: Read all entries in data folder
  const allEntries = fs.readdirSync(ROOT_DATA_DIR);

  // Step 2: Filter only directories (years)
  const yearFolders = allEntries.filter((name) => {
    const fullPath = path.join(ROOT_DATA_DIR, name);
    return fs.statSync(fullPath).isDirectory();
  });

  // Step 3: Sort years numerically, generate all possible month file paths
  const fileNames = yearFolders
    .sort()
    .map((year) => MONTH_NAMES.map((month) => `${year}/${month}.txt`))
    .flat(1);

  return fileNames;
};

/**
 * Streams a file and extracts "Number of people: X" value efficiently
 * Stops reading immediately after finding the pattern (memory efficient for large files)
 * @param {string} filePath - Relative path like "1001/January.txt"
 * @returns {Promise<number|null>} Extracted number or null if not found/error
 */
const getValueInFile = async (filePath) => {
  return new Promise((resolve) => {
    const fullPath = path.join(ROOT_DATA_DIR, filePath);
    const stream = fs.createReadStream(fullPath, { encoding: "utf8" });
    let buffer = "";

    // Regex captures digits after "[[Number of people: "
    const regex = /\[\[Number of people: (\d+)\]\]/;

    stream.on("data", (chunk) => {
      buffer += chunk;
      const match = buffer.match(regex);

      // Check for pattern match
      if (match) {
        stream.destroy(); // Stop reading
        resolve(parseInt(match[1])); // Return the number
        return;
      }
    });

    stream.on("end", () => resolve(null));
    stream.on("error", () => resolve(null));
  });
};

/**
 * Binary search implementation to find exact value match across sorted file list
 * Time complexity: O(M * log(N)) where N = #files, M = time to read each file
 * @param {number} valueToFind - Target "Number of people" value
 */
const findYearForValue = async (valueToFind) => {
  const yearMonthList = getYearMonthList();

  // Early exit for empty data
  if (!yearMonthList.length) {
    console.log("Data is empty");
    return;
  }

  let first = 0,
    last = yearMonthList.length - 1;

  while (first <= last) {
    let midIdx = Math.floor((first + last) / 2);
    const filePathAtMid = yearMonthList[midIdx];

    const valueInFile = await getValueInFile(filePathAtMid);

    // Search right half (later dates)
    if (valueInFile < valueToFind) {
      first = midIdx + 1;
    }
    // Search left half (earlier dates)
    else if (valueInFile > valueToFind) {
      last = midIdx - 1;
    } else {
      const fileYear = filePathAtMid.split("/")[0];
      console.log("Value found in year", fileYear);
      return;
    }
  }

  console.log("Value not found!!");
};

/** Interactive CLI interface */
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const askForValue = () => {
  rl.question("Enter the value you want to search for: ", async (input) => {
    const valueToFind = parseInt(input.trim());

    if (isNaN(valueToFind)) {
      console.log("Please enter a valid number!!");
      rl.close();
      return;
    }

    console.log(`Searching for ${valueToFind}...`);
    await findYearForValue(valueToFind);

    rl.close();
  });
};

// Start the application
askForValue();
