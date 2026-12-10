import log from '../../log'
import { colors } from '../../types'
import * as g from '../../global';
import { DIR, Pos, posKey } from '../../helpers/map/map2D';
import { iterate, tileOrNull } from '../../helpers/map/rowFirstGrid';
import dijkstras, { NextNode } from '../../helpers/map/path/dijkstras';

export default async function icyexpanse() {
    log('Day 10: Icy Expanse');

    await g.run('2026/10_Icy_Expanse', [
        ['Part 1 test 1', part1, 'sampleData1.txt', 28],
        ['Part 1 test 2', part1, 'sampleData2.txt', 48384],
        ['Part 1', part1, 'input.txt', 40356020224],
        false,
        ['Part 2 test 1', part2, 'sampleData2.txt', 0],
        ['Part 2', part2, 'input.txt', null],
    ], parseData);
}

enum TILE {
    WALL = '#',
    PATH = '.',
    ROBOT = '@',
    SHELTER = 'S'
}

type Data = ReturnType<typeof parseData>;
function parseData(_data: string[]) {
    const regions = [];
    let region: string[] = [];

    for (const row of _data) {
        if (row == "") {
            regions.push(region);
            region = [];
            continue;
        }
        region.push(row);
    }

    regions.push(region);

    return regions;
}

async function part1(data: Data): Promise<number> {
    let instructions = 1;
    for (const region of data)
        instructions *= evaluateRegion(region);

    return instructions;
}

async function part2(data: Data): Promise<number> {
    return -Infinity;
}

function evaluateRegion(map: string[]): number {
    const { robots, shelters } = findMarks(map);

    let instructions = 0;
    for (const robot of robots) {
        const djk = dijkstras({
            startTile: robot,
            startKey: posKey(robot),
            getNext(current) {
                const next: NextNode<Pos>[] = [];

                for (const dir of getLTRD(current.tile)) {
                    const tile = tileOrNull(map, dir);
                    if (tile === null || tile === "#")
                        continue;

                    next.push([dir, posKey(dir)]);
                }

                return next;
            }
        });

        instructions += (() => {
            for (const shelter of shelters)
                if (djk[posKey(shelter)])
                    return djk[posKey(shelter)].score;

            throw new Error('Shelter for robot not found.');
        })();
    }

    return instructions;
}

function findMarks(map: string[]) {
    const robots: Pos[] = [];
    const shelters: Pos[] = [];

    iterate(map, (val, r, c) => {
        if (val == TILE.ROBOT)
            return robots.push([r, c]);

        if (val == TILE.SHELTER)
            return shelters.push([r, c]);
    });

    return { robots, shelters };
}

function getNextPos([r, c]: Pos, dir: DIR) {
    if (dir === DIR.LEFT)
        return [r, c - 1];
    if (dir === DIR.UP)
        return [r - 1, c];
    if (dir === DIR.RIGHT)
        return [r, c + 1];
    if (dir === DIR.DOWN)
        return [r + 1, c];

    throw new Error('Invalid invocation')
}

function getLTRD(current: Pos) {
    return [
        getNextPos(current, DIR.LEFT),
        getNextPos(current, DIR.UP),
        getNextPos(current, DIR.RIGHT),
        getNextPos(current, DIR.DOWN)
    ] as [Pos, Pos, Pos, Pos];
} 