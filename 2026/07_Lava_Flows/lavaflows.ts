import log from '../../log'
import { colors } from '../../types'
import * as g from '../../global';
import { Pos } from '../../helpers/map/map2D';
import { move } from '../../helpers/map/cartesian';

export default async function lavaflows() {
    log('Day 7: Lava Flows');

    await g.run('2026/07_Lava_Flows', [
        ['Part 1 test 1', part1, 'sampleData1.txt', '10185,13797'],
        ['Part 1', part1, 'input.txt', '13456,19556'],
        null,
        // ['Part 2 test 1', part2, 'sampleData2.txt', '?'],
        ['Part 2', part2, 'input.txt', null],
    ], parseData);
}

type Data = ReturnType<typeof parseData>;
function parseData(_data: string[]) {
    let data = [..._data];
    const points: { [key: string]: Pos } = {};

    while (true) {
        let nextData: string[] = [];
        for (const ins of data) {
            const ID = ins.split(" ")[0];

            if (ins.substring(ID.length).startsWith(' is at ')) {
                const pos = ins.substring(ID.length + 7).split(',').map(n => parseInt(n));
                if (pos.length != 2)
                    throw new Error('Invalid Pos');

                points[ID] = pos as Pos;
                // console.log(`${ID} : ${points[ID]},${points[ID][1]}`)
                continue;
            }

            if (ins.substring(ID.length).startsWith(' is between ')) {
                const pnts = ins.substring(ID.length + 12).split(' and ');

                if (!points[pnts[0]] || !points[pnts[1]]) {
                    nextData.push(ins);
                    // console.log(`${ID} : Waiting for ${!points[pnts[0]] ? pnts[0] : pnts[1]}`);
                    continue;
                }

                const diffX = points[pnts[0]][0] - points[pnts[1]][0];
                const diffY = points[pnts[0]][1] - points[pnts[1]][1];
                points[ID] = [
                    points[pnts[0]][0] - diffX / 2,
                    points[pnts[0]][1] - diffY / 2,
                ]
                // console.log(`${ID} : ${points[ID]},${points[ID][1]}`);
                continue;
            }

            // '{ID} is X,Y from P';
            const [posStr, point] = ins.substring(ID.length + 4).split(' from ');
            if (!points[point]) {
                nextData.push(ins);
                // console.log(`${ID} : Waiting for ${point}`);
                continue;
            }

            const pos = posStr.split(',').map(n => parseInt(n));
            points[ID] = [points[point][0] + pos[0], points[point][1] + pos[1]];
            // console.log(`${ID} : ${points[ID]},${points[ID][1]}`);
            continue;
        }
        if (nextData.length == data.length) {
            // console.log("No progress, leaving unresolved: " + nextData.map(e => e.split(" ")[0]).join(', '));
            break;
        }
        data = nextData;
    }

    return points;
}

async function part1(data: Data): Promise<string> {
    const shovel = data['SHOVEL'];
    return `${shovel[0]},${shovel[1]}`;
}

async function part2(data: Data): Promise<string> {
    const X = data['X'];
    return `${X[0]},${X[1]}`;
}