import log from '../../log'
import * as g from '../../global';

export default async function wordpass() {
    log('Day 8: Word Pass');

    await g.run('2026/08_Word_Pass', [
        ['Part 1 test 1', part1, 'sampleData1.txt', 'dceacbed'],
        ['Part 1', part1, 'input.txt', null],
        false,
        ['Part 2 test 1', part2, 'sampleData2.txt', ''],
        ['Part 2', part2, 'input.txt', null],
    ], parseData);
}

type Data = ReturnType<typeof parseData>;
function parseData(_data: string[]) {
    const seed = _data[0].split(': ')[1];
    const start = parseInt(_data[1].split(': ')[1]);
    const length = parseInt(_data[2].split(': ')[1]);
    return { seed, start, length }
}

async function part1(data: Data): Promise<string> {
    let password = data.seed;
    let i = 0;
    while (password.length < data.start + data.length)
        password += password.substring(i, i + i++ + 1).split("").reverse().join("");

    return password.substring(data.start - 1, data.start - 1 + data.length);
}

async function part2(data: Data): Promise<string> {
    return 'XXX';
}