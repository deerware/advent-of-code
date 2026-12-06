import log from '../../log'
import { colors } from '../../types'
import * as g from '../../global';
import { textChangeRangeIsUnchanged } from 'typescript';

export default async function obscuredairfield() {
    log('Day 6: Obscured Airfield');

    await g.run('2026/06_Obscured_Airfield', [
        ['Part 1 test 1', part1, 'sampleData1.txt', 6],
        ['Part 1 test 2', part1, 'sampleData1_2.txt', 13],
        ['Part 1', part1, 'input.txt', 987],
        false,
        ['Part 2 test 1', part2, 'sampleData2.txt', 0],
        ['Part 2', part2, 'input.txt', null],
    ], parseData);
}

type Data = ReturnType<typeof parseData>;
function parseData(_data: string[]) {
    const connections: { [key: number]: number[] } = {};

    function addConn(n1: number, n2: number) {
        if (connections[n1] === undefined)
            connections[n1] = [n2];
        else
            if (!connections[n1].includes(n2))
                connections[n1].push(n2);

        if (connections[n2] === undefined)
            connections[n2] = [n1];
        else
            if (!connections[n2].includes(n1))
                connections[n2].push(n1);
    }

    for (const line of _data) {
        const parts = line.split('-');
        let num = parseInt(parts[0]);

        for (const conn of parts[1].split(','))
            addConn(num, parseInt(conn));
    }

    const corners = [];
    const edges = [];
    const middles = [];

    for (const _key in connections) {
        const key = parseInt(_key);
        const len = connections[key].length;
        if (len === 2)
            corners.push(key);
        if (len === 3)
            edges.push(key);
        middles.push(key);
    }

    return { connections, corners, edges, middles };
}

async function part1(data: Data): Promise<number> {
    const map: number[][] = [];

    map[0] = [data.corners.pop()!];

    // First row
    let prev = map[0][0];
    let prevprev = map[0][0];
    let lastPos = 0;
    while (true) {
        const next = findNeighbourEdge(data, prev, prevprev);
        if (next === false) {
            map[0][++lastPos] = findNeighbourCorner(data, prev, map[0][0])
            break;
        }

        map[0][++lastPos] = next;
        prevprev = prev;
        prev = next;
    }

    // Left column
    prev = map[0][0];
    lastPos = 0;
    while (true) {
        const next = findNeighbourEdge(data, prev, prevprev, map[0][1]);
        if (next === false) {
            map[++lastPos] = [findNeighbourCorner(data, prev, map[0][0])];
            break;
        }

        map[++lastPos] = [next];
        prevprev = prev;
        prev = next;
    }

    // Bottom row
    const bottomI = map.length - 1;
    prev = map[bottomI][0];
    lastPos = 0;
    while (true) {
        const next = findNeighbourEdge(data, prev, prevprev, map[bottomI - 1][0]);
        if (next === false) {
            map[bottomI][++lastPos] = findNeighbourCorner(data, prev, map[bottomI][0])
            break;
        }

        map[bottomI][++lastPos] = next;
        prevprev = prev;
        prev = next;
    }

    // Right row
    const rightI = map[0].length - 1;
    prev = map[0][rightI];
    lastPos = 0;
    while (true) {
        const next = findNeighbourEdge(data, prev, prevprev, map[0][rightI - 1]);
        if (next === false) {
            map[++lastPos][rightI] = findNeighbourCorner(data, prev, map[0][rightI]);
            break;
        }

        map[++lastPos][rightI] = next;
        prevprev = prev;
        prev = next;
    }

    // console.log(map);

    // Middles
    for (let r = 1; r < map.length - 1; r++)
        for (let c = 1; c < map[r].length; c++)
            map[r][c] = findMiddle(data, map[r][c - 1], map[r - 1][c], map[r - 1][c - 1]);

    // Find smack in the middle
    return map[(map.length - 1) / 2][(map[0].length - 1) / 2]

    return -Infinity;
}

async function part2(data: Data): Promise<number> {
    return -Infinity;
}

function findNeighbourEdge(data: Data, prev: number, ...ignore: number[]): number | false {
    const conns = data.connections[prev];

    for (const conn of conns)
        if (conn !== prev && (ignore === undefined || !ignore.includes(conn)) && data.edges.includes(conn)) {
            // console.log(`${prev} -> ${conn}`);
            return conn;
        }

    return false;
}

function findNeighbourCorner(data: Data, prev: number, ...ignore: number[]) {
    const conns = data.connections[prev];

    for (const conn of conns)
        if (conn !== prev && (ignore === undefined || !ignore.includes(conn)) && data.corners.includes(conn))
            return conn;

    throw new Error('Corner not found');
}

function findMiddle(data: Data, left: number, top: number, topleft: number): number {
    const connsLeft = data.connections[left];
    const connsTop = data.connections[top];

    for (const conn of connsLeft)
        if (conn !== topleft && connsTop.includes(conn))
            return conn;

    throw new Error('Middle not found');
}