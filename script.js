let array = [];
let isRunning = false;
let currentAlgo = "";
const speedInput = document.getElementById('speed');

// --- BACKGROUND ANIMATION ---
const bg = document.getElementById('bg-canvas');
const ctx = bg.getContext('2d');
bg.width = window.innerWidth; bg.height = window.innerHeight;

function drawBg() {
    ctx.fillStyle = "rgba(15, 23, 42, 0.1)";
    ctx.fillRect(0,0,bg.width, bg.height);
    ctx.fillStyle = "#1e293b";
    for(let i=0; i<20; i++) {
        ctx.beginPath();
        ctx.arc(Math.random()*bg.width, Math.random()*bg.height, 1, 0, Math.PI*2);
        ctx.fill();
    }
    requestAnimationFrame(drawBg);
}
drawBg();

// --- ALGO LOGIC ---
const sleep = () => new Promise(r => setTimeout(r, 500 - speedInput.value));

async function log(m) {
    const l = document.getElementById('log-content');
    l.innerHTML = `<div>> ${m}</div>` + l.innerHTML;
}

function generateArray() {
    array = Array.from({length: 15}, () => Math.floor(Math.random() * 80) + 10);
    renderBars();
}

function renderBars() {
    const container = document.getElementById('array-container');
    container.innerHTML = "";
    array.forEach((val, i) => {
        const bar = document.createElement('div');
        bar.className = 'bar';
        bar.style.height = `${val * 3}px`;
        bar.id = `bar-${i}`;
        container.appendChild(bar);
    });
}

function stopAlgorithm() {
    isRunning = false;
    location.reload(); // Simplest way to kill all async loops safely
}

// --- BUBBLE SORT (FIXED) ---
async function bubbleSort() {
    const bars = document.getElementsByClassName('bar');
    for(let i=0; i<array.length; i++) {
        for(let j=0; j<array.length-i-1; j++) {
            if(!isRunning) return;
            bars[j].style.background = "orange";
            if(array[j] > array[j+1]) {
                await log(`Swapping ${array[j]} and ${array[j+1]}`);
                [array[j], array[j+1]] = [array[j+1], array[j]];
                renderBars();
            }
            await sleep();
            bars[j].style.background = "";
        }
        bars[array.length-i-1].style.background = "#10b981";
    }
}

// --- MERGE SORT (RECURSIVE VISUAL) ---
async function mergeSort(start = 0, end = array.length - 1) {
    if(start >= end || !isRunning) return;
    const mid = Math.floor((start + end) / 2);
    await mergeSort(start, mid);
    await mergeSort(mid + 1, end);
    await merge(start, mid, end);
}

async function merge(start, mid, end) {
    let left = array.slice(start, mid + 1);
    let right = array.slice(mid + 1, end + 1);
    let i = 0, j = 0, k = start;

    while(i < left.length && j < right.length) {
        if(!isRunning) return;
        if(left[i] <= right[j]) {
            array[k] = left[i++];
        } else {
            array[k] = right[j++];
        }
        renderBars();
        document.getElementById(`bar-${k}`).style.background = "yellow";
        await sleep();
        k++;
    }
    while(i < left.length) array[k++] = left[i++];
    while(j < right.length) array[k++] = right[j++];
    renderBars();
}

// --- NAVIGATION ---
function switchToLab(algo) {
    currentAlgo = algo;
    document.getElementById('home-screen').classList.add('hidden');
    document.getElementById('lab-screen').classList.remove('hidden');
    document.getElementById('current-algo-name').innerText = algo.toUpperCase();
    
    if(algo === 'bfs' || algo === 'dfs') {
        document.getElementById('array-container').classList.add('hidden');
        document.getElementById('graph-canvas').classList.remove('hidden');
        log("Graph Mode: Nodes are randomly linked.");
    } else {
        generateArray();
    }
}

async function runAlgorithm() {
    isRunning = true;
    if(currentAlgo === 'bubble') await bubbleSort();
    if(currentAlgo === 'merge') await mergeSort();
    if(currentAlgo === 'linear') {
        const target = array[Math.floor(Math.random()*array.length)];
        log(`Searching for ${target}`);
        const bars = document.getElementsByClassName('bar');
        for(let i=0; i<array.length; i++) {
            if(!isRunning) return;
            bars[i].style.background = "orange";
            await sleep();
            if(array[i] === target) {
                bars[i].style.background = "#10b981";
                return;
            }
            bars[i].style.background = "red";
        }
    }
}
