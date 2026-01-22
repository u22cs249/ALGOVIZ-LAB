let array = [];
let isRunning = false;
let currentAlgo = "";

const descriptions = {
    'bubble': "Repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.",
    'quick': "A Divide and Conquer algorithm. It picks an element as 'pivot' and partitions the array around it.",
    'linear': "Checks every element in the list sequentially until the match is found.",
    'binary': "Finds the position of a target value within a SORTED array by repeatedly dividing the search interval in half."
};

function showHome() {
    isRunning = false;
    document.getElementById('home-screen').classList.remove('hidden');
    document.getElementById('lab-screen').classList.add('hidden');
}

function switchToLab(algo) {
    currentAlgo = algo;
    isRunning = false;
    document.getElementById('home-screen').classList.add('hidden');
    document.getElementById('lab-screen').classList.remove('hidden');
    document.getElementById('current-algo-name').innerText = algo.toUpperCase();
    document.getElementById('algo-description').innerText = descriptions[algo];
    
    // Set Complexities
    const specs = {
        'bubble': {t: "O(n²)", s: "O(1)"},
        'quick': {t: "O(n log n)", s: "O(log n)"},
        'linear': {t: "O(n)", s: "O(1)"},
        'binary': {t: "O(log n)", s: "O(1)"}
    };
    document.getElementById('time-comp').innerText = specs[algo].t;
    document.getElementById('space-comp').innerText = specs[algo].s;
    
    generateArray();
}

function generateArray() {
    array = [];
    const container = document.getElementById('container');
    container.innerHTML = "";
    for (let i = 0; i < 20; i++) {
        let val = Math.floor(Math.random() * 90) + 10;
        array.push(val);
        const bar = document.createElement("div");
        bar.className = "bar";
        bar.id = `bar-${i}`;
        bar.style.height = `${val * 3}px`;
        bar.innerText = val;
        container.appendChild(bar);
    }
    if (currentAlgo === 'binary') array.sort((a,b) => a-b); // Binary search needs sorted array
    updateBars();
}

function updateBars() {
    const bars = document.getElementsByClassName('bar');
    for(let i=0; i<array.length; i++) {
        bars[i].style.height = `${array[i] * 3}px`;
        bars[i].innerText = array[i];
        bars[i].style.backgroundColor = "#2563eb";
    }
}

async function log(msg) {
    const logContent = document.getElementById('log-content');
    logContent.innerHTML += `> ${msg}<br>`;
    logContent.scrollTop = logContent.scrollHeight;
}

const sleep = () => new Promise(res => setTimeout(res, 500 - document.getElementById('speed').value));

function stopAlgorithm() {
    isRunning = false;
    document.getElementById('log-content').innerHTML = "Resetting...";
    generateArray();
    document.getElementById('start-btn').disabled = false;
}

async function runAlgorithm() {
    isRunning = true;
    document.getElementById('start-btn').disabled = true;
    document.getElementById('log-content').innerHTML = "Starting...<br>";
    
    if (currentAlgo === 'bubble') await bubbleSort();
    if (currentAlgo === 'quick') await quickSort(0, array.length - 1);
    if (currentAlgo === 'linear') await linearSearch();
    if (currentAlgo === 'binary') await binarySearch();

    isRunning = false;
    document.getElementById('start-btn').disabled = false;
}

// --- QUICK SORT LOGIC ---
async function quickSort(start, end) {
    if (start >= end || !isRunning) return;
    let index = await partition(start, end);
    await Promise.all([
        quickSort(start, index - 1),
        quickSort(index + 1, end)
    ]);
}

async function partition(start, end) {
    let bars = document.getElementsByClassName('bar');
    let pivotValue = array[end];
    let pivotIndex = start;
    bars[end].style.backgroundColor = "red"; // Pivot
    
    for (let i = start; i < end; i++) {
        if (!isRunning) return;
        bars[i].style.backgroundColor = "orange";
        if (array[i] < pivotValue) {
            await log(`Swapping ${array[i]} with ${array[pivotIndex]} (less than pivot ${pivotValue})`);
            [array[i], array[pivotIndex]] = [array[pivotIndex], array[i]];
            updateBars();
            pivotIndex++;
        }
        await sleep();
        bars[i].style.backgroundColor = "#2563eb";
    }
    [array[pivotIndex], array[end]] = [array[end], array[pivotIndex]];
    updateBars();
    return pivotIndex;
}

// --- BINARY SEARCH LOGIC ---
async function binarySearch() {
    let bars = document.getElementsByClassName('bar');
    array.sort((a,b) => a-b); // Ensure sorted
    updateBars();
    
    let target = array[Math.floor(Math.random() * array.length)];
    await log(`Target: Looking for ${target}`);
    
    let low = 0, high = array.length - 1;
    while (low <= high && isRunning) {
        let mid = Math.floor((low + high) / 2);
        bars[mid].style.backgroundColor = "orange";
        await log(`Checking middle index ${mid} (Value: ${array[mid]})`);
        await sleep();

        if (array[mid] === target) {
            bars[mid].style.backgroundColor = "#10b981";
            await log(`Found ${target} at index ${mid}!`);
            return;
        } else if (array[mid] < target) {
            await log(`${array[mid]} is too low. Moving right.`);
            for(let i=low; i<=mid; i++) bars[i].style.opacity = "0.3";
            low = mid + 1;
        } else {
            await log(`${array[mid]} is too high. Moving left.`);
            for(let i=mid; i<=high; i++) bars[i].style.opacity = "0.3";
            high = mid - 1;
        }
    }
}

// Initial Setup
generateArray();
