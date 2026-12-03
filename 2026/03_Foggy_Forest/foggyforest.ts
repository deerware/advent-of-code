import log from '../../log'
import { colors } from '../../types'
import * as g from '../../global';

export default async function foggyforest() {
    log('Day 3: Foggy Forest');

    await g.run('2026/03_Foggy_Forest', [
        ['Part 1 test 1', part1, 'sampleData1.txt', 1],
        ['Part 1 test 2', part1, 'sampleData2.txt', 1],
        ['Part 1 test 3', part1, 'sampleData3.txt', 1],
        ['Part 1 test 4', part1, 'sampleData4.txt', 2],
        ['Part 1 test 5', part1, 'sampleData5.txt', 2],
        ['Part 1 test 6', part1, 'sampleData6.txt', 5],
        ['Part 1 test 7', part1, 'sampleData7.txt', 30],
        ['Part 1', part1, 'input.txt', 392],
        null,
        ['Part 2 test 0', part2, 'sampleData1.txt', 1],
        ['Part 2 test 1', part2, 'sampleData8.txt', 1],
        ['Part 2 test 1', part2, 'sampleData9.txt', 1],
        ['Part 2 test 1', part2, 'sampleData10.txt', 6],
        ['Part 2 test 1', part2, 'sampleData11.txt', 5],
        ['Part 2 test 1', part2, 'sampleData12.txt', 196],
        ['Part 2', part2, 'input.txt', 1976],
    ], parseData);
}

type Data = ReturnType<typeof parseData>;
function parseData(_data: string[]) {
    return _data;
}

const TREE = '#';

async function part1(data: Data): Promise<number> {
    let trees = 0;
    for (let r = 0; r < data.length; r++) {
        const row = data[r];

        let c = -1;
        while (true) {
            c = row.indexOf(TREE, c + 1);
            if (c < 0)
                break;

            let nextC = c;
            while (true) {
                nextC = row.indexOf(TREE, nextC + 1);
                if (nextC < 0)
                    break;

                const nextR = data[r + (nextC - c)]
                if (!nextR)
                    break;

                if (nextR[c] === TREE && nextR[nextC] === TREE)
                    trees++;
            }
        }
    }
    return trees;
}

async function part2(data: Data): Promise<number> {
    let trees = 0;
    for (let r = 0; r < data.length; r++) {
        const row = data[r];

        let c = -1;
        while (true) {
            c = row.indexOf(TREE, c + 1);
            if (c < 0)
                break;

            for (let size = 1; size < row.length; size++) {
                for (let rot = 0; rot < size; rot++) {
                    const edges = findEdges(data, [r, c], size, rot);
                    if (!edges)
                        continue;

                    if (data[edges[0][0]][edges[0][1]] === TREE && data[edges[1][0]][edges[1][1]] === TREE && data[edges[2][0]][edges[2][1]] === TREE)
                        trees++;
                }
            }
        }
    }
    return trees;
}

function findEdges(map: string[], [r, c]: [number, number], size: number, rotation: number = 0) {
    const edges = [
        [r + rotation, c + size - rotation], // Top right
        [r + size - rotation, c - rotation], // Bottom left
        [r + size, c + size - 2 * rotation] // Bottom right
    ];

    if (edges[0][0] < 0 || edges[0][0] > map.length - 1)
        return false;

    if (edges[1][0] < 0 || edges[1][0] > map.length - 1)
        return false;

    if (edges[2][0] < 0 || edges[2][0] > map.length - 1)
        return false;


    if (edges[0][1] < 0 || edges[0][1] > map[r].length - 1)
        return false;

    if (edges[1][1] < 0 || edges[1][1] > map[r].length - 1)
        return false;

    if (edges[2][1] < 0 || edges[2][1] > map[r].length - 1)
        return false;

    return edges;
}