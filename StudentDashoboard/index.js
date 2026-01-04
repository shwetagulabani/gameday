let arr = [];

let table = document.querySelector('#table');
let ipName = document.querySelector('#ipName');
let ipMarks = document.querySelector('#ipMarks');
let ip = document.querySelector('#ip');
let btn = document.querySelector('#btn');
let sortedTable = document.querySelector('#sortedTable');
let sortedTableParent = document.querySelector('#sortedTableParent');
let ip2 = document.querySelector('#ip2');
let searchResult = document.querySelector('#searchResult');

ip.addEventListener('click', addStudent);
btn.addEventListener('click', SortByMarks);
ip2.addEventListener('input', findStudents);

function addStudent() {
    let obj = {
        name: ipName.value,
        marks: Number(ipMarks.value)
    };
    arr.push(obj);
    renderTable(arr);
    ipName.value = '';
    ipMarks.value = '';
    ipName.focus();
}

function renderTable(data) {
    table.innerHTML = '';
    for (let i of data) {
        let tr = document.createElement('tr');
        let td1 = document.createElement('td');
        td1.textContent = i.name;
        let td2 = document.createElement('td');
        td2.textContent = i.marks;
        tr.append(td1, td2);
        table.appendChild(tr);
    }
}

function SortByMarks() {
    sortedTableParent.style.display = 'table';
    sortedTable.innerHTML = '';
    arr.sort((a, b) => b.marks - a.marks);
    for (let i of arr) {
        let tr = document.createElement('tr');
        let td1 = document.createElement('td');
        td1.textContent = i.name;
        let td2 = document.createElement('td');
        td2.textContent = i.marks;
        tr.append(td1, td2);
        sortedTable.appendChild(tr);
    }
}

function findStudents() {
    let val = ip2.value.toLowerCase();
    searchResult.innerHTML = '';
    for (let i of arr) {
        if (i.name.toLowerCase().includes(val) && val !== '') {
            let tr = document.createElement('tr');
            let td1 = document.createElement('td');
            td1.textContent = i.name;
            let td2 = document.createElement('td');
            td2.textContent = i.marks;
            tr.append(td1, td2);
            searchResult.appendChild(tr);
        }
    }
}
