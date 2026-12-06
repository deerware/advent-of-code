import log from '../../log'
import { colors } from '../../types'
import * as g from '../../global';
import { textChangeRangeIsUnchanged } from 'typescript';
import { DIR8, manhattan, mirrorMapL2R, Pos, rotateMap } from '../../helpers/map/map2D';
import { dir } from '../../helpers/map/cartesian';

export default async function obscuredairfield() {
    log('Day 6: Obscured Airfield');

    await g.run('2026/06_Obscured_Airfield', [
        g.e('Part 1 test 1', part1, 'sampleData1.txt', 6),
        g.e('Part 1 test 2', part1, 'sampleData1_2.txt', 13),
        g.e('Part 1', part1, 'input.txt', 987),
        null,
        g.e('Part 2 test 1', part2, 'sampleData1.txt', '12,22', [11, 20], [10, 22], 7),
        g.e('Part 2', part2, 'input.txt', '31,53', [47, 30], [29, 59], 2026),
    ], parseData, true);
}

type Data = ReturnType<typeof parseData>;
type Map = number[][];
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

function createMap(_data: Data): Map {
    const map: Map = [];

    const data = JSON.parse(JSON.stringify(_data));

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

    return map
}

async function part1(data: Data): Promise<number> {
    const map = createMap(data);

    // Find the very middle
    return map[(map.length - 1) / 2][(map[0].length - 1) / 2];
}

async function part2(data: Data, pos1: Pos, pos2: Pos, search: number, mirror = 0): Promise<string> {
    let map = createMap(data);

    if (mirror == 1)
        map = mirrorMapL2R(map);
    if (mirror == 2)
        map = mirrorMapL2R(rotateMap(map));
    if (mirror > 2)
        throw new Error("Points out of place even after mirroring.");

    const rel = dir(pos1, pos2);
    let p1, p2

    for (let attempt = 0; ; attempt++) {
        if (attempt >= 4)
            throw new Error('Valid rotation not found');

        p1 = findPos(map, 1);
        p2 = findPos(map, 2);

        if (dir(p1, p2) == rel)
            break;

        map = rotateMap(map);
    }

    const found = findPos(map, search);

    const diffX = pos1[0] - p1[0];
    const diffY = pos1[1] - p1[1];

    const p2offset = [p2[0] + diffX, p2[1] + diffY] as Pos

    if (dir(p2offset, pos2) !== null)
        return part2(data, pos1, pos2, search, mirror + 1);

    return `${found[0] + diffX},${found[1] + diffY}`;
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

function findPos(map: Map, id: number) {
    for (let r = 0; r < map.length; r++)
        if (map[r].indexOf(id) !== -1)
            return [map[r].indexOf(id), map.length - r - 1] as Pos;

    throw new Error("Point not found");
}