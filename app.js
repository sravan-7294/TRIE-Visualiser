class TrieNode {
  constructor() {
    this.children = new Array(26).fill(null);
    this.eow = false;
  }
}

class Trie {
  constructor() {
    this.root = new TrieNode();
  }

  insert(word) {
    let node = this.root;
    for (let char of word) {
      let index = char.charCodeAt(0) - "a".charCodeAt(0);
      if (node.children[index] === null) {
        node.children[index] = new TrieNode();
      }
      node = node.children[index];
    }
    node.eow = true;
  }

  search(word) {
    let node = this.root;
    for (let char of word) {
      let index = char.charCodeAt(0) - "a".charCodeAt(0);
      if (node.children[index] === null) {
        return false;
      }
      node = node.children[index];
    }
    return node.eow;
  }

  remove(word) {
    this.removeHelper(this.root, word.toLowerCase(), 0);
  }

  removeHelper(node, word, depth) {
    if (!node) return false;

    if (depth === word.length) {
      if (node.eow) {
        node.eow = false;
        return node.children.every((child) => child === null);
      }
      return false;
    }

    let index = word.charCodeAt(depth) - "a".charCodeAt(0);
    if (this.removeHelper(node.children[index], word, depth + 1)) {
      node.children[index] = null;
      return !node.eow && node.children.every((child) => child === null);
    }

    return false;
  }

  visualize() {
    const result = [];
    this.visualizeNode(this.root, "", result);
    return result;
  }

  visualizeNode(node, prefix, result) {
    if (node.eow) {
      result.push(prefix);
    }
    for (let i = 0; i < 26; i++) {
      if (node.children[i] !== null) {
        this.visualizeNode(
          node.children[i],
          prefix + String.fromCharCode(i + 97),
          result
        );
      }
    }
  }

  startsWith(prefix) {
    let node = this.root;
    for (let char of prefix) {
      let index = char.charCodeAt(0) - "a".charCodeAt(0);
      if (node.children[index] === null) {
        return [];
      }
      node = node.children[index];
    }
    const result = [];
    this.collectAllWords(node, prefix, result);
    return result;
  }
  collectAllWords(node, prefix, result) {
    if (node.eow) {
      result.push(prefix);
    }
    for (let i = 0; i < 26; i++) {
      if (node.children[i] !== null) {
        this.collectAllWords(
          node.children[i],
          prefix + String.fromCharCode(i + 97),
          result
        );
      }
    }
  }
}

const trie = new Trie();

function insertWord() {
  const word = document.getElementById("wordInput").value.trim();
  if (word) {
    trie.insert(word.toLowerCase());
    document.getElementById(
      "result"
    ).textContent = `'${word}' inserted into the Trie.`;
    displayTrie();
  } else {
    document.getElementById("result").textContent = "Please enter a word.";
  }
}

function searchWord() {
  const word = document.getElementById("wordInput").value.trim();
  if (word) {
    const isFound = trie.search(word.toLowerCase());
    document.getElementById("result").textContent = isFound
      ? `'${word}' is found in the Trie.`
      : `'${word}' is not found in the Trie.`;
  } else {
    document.getElementById("result").textContent = "Please enter a word.";
  }
}

function removeWord() {
  const word = document.getElementById("wordInput").value.trim();
  if (word) {
    trie.remove(word.toLowerCase());
    document.getElementById(
      "result"
    ).textContent = `'${word}' removed from the Trie (if it existed).`;
    displayTrie();
  } else {
    document.getElementById("result").textContent = "Please enter a word.";
  }
}

function displayTrie() {
  const visualization = trie.visualize();
  const container = document.getElementById("trieVisualization");
  container.innerHTML = `<strong>Words in Trie:</strong><pre>${JSON.stringify(
    visualization,
    null,
    2
  )}</pre>`;
}

function searchPrefix() {
  const word = document.getElementById("wordInput").value.trim();
  if (word) {
    const results = trie.startsWith(word.toLowerCase());
    if (results.length > 0) {
      document.getElementById("result").innerHTML = `
                <strong>Words starting with '${word}':</strong><br>${results.join(
        "<br>"
      )}
            `;
    } else {
      document.getElementById(
        "result"
      ).textContent = `No words found with prefix '${word}'.`;
    }
  } else {
    document.getElementById("result").textContent = "Please enter a prefix.";
  }
}
