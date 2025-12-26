const readline = require('readline');

class Node {
  constructor(value = null) {
    this.value = value;
    this.children = new Map();
    this.endOfWord = false;
  }
}

class Trie {
  constructor() {
    this.root = new Node();
  }

  insert(word) {
    let current = this.root;
    const chars = word.toLowerCase();

    for (const ch of chars) {
      if (!current.children.has(ch)) {
        current.children.set(ch, new Node(ch));
      }
      current = current.children.get(ch);
    }
    current.endOfWord = true;
  }

  has(word) {
    let current = this.root;
    const chars = word.toLowerCase();

    for (const ch of chars) {
      if (!current.children.has(ch)) {
        return false;
      }
      current = current.children.get(ch);
    }
    return current.endOfWord;
  }

  delete(word) {
    const deleteHelper = (node, word, index) => {
      if (index === word.length) {
        if (node.children.size > 0) {
          node.endOfWord = false;
          return node;
        }
        return null;
      }

      const char = word[index];
      const childNode = node.children.get(char);
      if (childNode) {
        node.children.set(char, deleteHelper(childNode, word, index + 1));
      }

      if (node.children.get(char) === null) {
        node.children.delete(char);
      }

      if (!node.endOfWord && node.children.size === 0) {
        return null;
      }
      return node;
    };

    this.root = deleteHelper(this.root, word, 0);
  }

  reset() {
    this.root = new Node();
  }
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const trie = new Trie();

const askParagraph = (callback) => {
  rl.question('Enter the paragraph: ', (input) => {
    const paragraph = input.trim();
    if (paragraph === '') {
      console.log('Please enter a valid paragraph!');
      return askParagraph(callback);
    }
    callback(paragraph);
  });
};

const askTargetWord = (trieContext) => {
  rl.question('Enter the word to search for: ', (input) => {
    const targetWord = input.trim();
    if (targetWord === '') {
      console.log('Please enter a valid word!');
      return askTargetWord(trieContext, callback); // Reuse existing Trie
    }

    // Search using existing Trie context
    const found = trieContext.trie.has(targetWord);

    console.log('\n=== Search Results ===');
    console.log(
      `Words inserted: ${trieContext.words.slice(0, 5).join(', ')}${
        trieContext.words.length > 5 ? '...' : ''
      }`
    );
    console.log(`Target word: "${targetWord}"`);
    console.log(`Found in Trie: ${found ? 'YES' : 'NO'}`);
    console.log('=====================\n');

    askContinue((continueAnswer) => {
      if (continueAnswer[0] === 'y') {
        askTargetWord(trieContext);
      } else {
        rl.close();
      }
    });
  });
};

const askContinue = (callback) => {
  rl.question('Search for another word? (y/n): ', (answer) => {
    callback(answer.toLowerCase());
  });
};

const startSearch = () => {
  askParagraph((paragraph) => {
    const words = paragraph
      .trim()
      .split(/\s+/)
      .filter((word) => word.length > 0);

    words.forEach((word) => trie.insert(word));
    console.log(`Inserted ${words.length} words into Trie`);
    console.log(
      `Words inserted: ${words.slice(0, 5).join(', ')}${
        words.length > 5 ? '...' : ''
      }`
    );

    const trieContext = { trie, words };

    askTargetWord(trieContext);

    askTargetWord((targetWord) => {
      const found = trie.has(targetWord);

      console.log('\n=== Search Results ===');
      console.log(
        `Words inserted: ${words.slice(0, 5).join(', ')}${
          words.length > 5 ? '...' : ''
        }`
      );
      console.log(`Target word: "${targetWord}"`);
      console.log(`Found in Trie: ${found ? 'YES' : 'NO'}`);
      console.log('=====================\n');

      askContinue((continueAnswer) => {
        if (continueAnswer === 'y') {
          askTargetWord(callback);
        } else {
          rl.close();
        }
      });
    });
  });
};

startSearch();
