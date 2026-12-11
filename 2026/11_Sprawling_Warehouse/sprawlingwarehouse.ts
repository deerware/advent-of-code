import log from '../../log'
import { colors } from '../../types'
import * as g from '../../global';

export default async function sprawlingwarehouse() {
    log('Day 11: Sprawling Warehouse');

    await g.run('2026/11_Sprawling_Warehouse', [
        ['Part 1 test 1', part1, 'sampleData1.txt', 3545],
        ['Part 1', part1, 'input.txt', 3581454849140],
        null,
        ['Part 2 test 1', part2, 'sampleData1.txt', 40],
        ['Part 2', part2, 'input.txt', null],
    ], parseData);
}

enum OPERATION { ADD, SUBTRACT };
enum CONDITION { LT, GT };
type Instruction = { op: OPERATION, val: number, condition?: { op: CONDITION, val: number }, line: string }

type Data = ReturnType<typeof parseData>;
function parseData(_data: string[]) {
    const instructions = [];
    for (const line of _data) {
        const op = line.startsWith("acc = acc + ") ? OPERATION.ADD : OPERATION.SUBTRACT;
        const val = op == OPERATION.ADD ?
            line.substring(12).split(" ")[0] : line.substring(6).split(" ")[0]
        const instruction: Instruction = { op, val: parseInt(val), line };

        if (line.indexOf(' if ') != -1) {
            const cond = line.substring(line.indexOf(' if ') + 4).split(" ")
            instruction.condition = {
                op: cond[1] == '>' ? CONDITION.GT : CONDITION.LT,
                val: parseInt(cond[2])
            };
        }

        instructions.push(instruction);
    }
    return instructions;
}

async function part1(data: Data): Promise<number> {
    let acc = 2026;

    for (const ins of data) {
        if (!evalCond(acc, ins.condition))
            continue;

        if (ins.op == OPERATION.ADD)
            acc += ins.val;
        else
            acc = ins.val - acc;
    }

    return acc;
}

async function part2(data: Data): Promise<number> {
    data.reverse()
    let nums = [2026]

    let i = 0;
    for (const ins of data) {
        console.log(i++, nums.length);
        let newNums: number[] = [];
        if (ins.condition) {
            for (const num of nums) {
                if (!evalCond(num, ins.condition))
                    newNums.push(num);

                const sNum = sourceNum(num, ins);
                if (evalCond(sNum, ins.condition))
                    if (!newNums.includes(sNum))
                        newNums.push(sNum);
            }

        } else
            for (const num of nums)
                newNums.push(sourceNum(num, ins));

        nums = newNums;
    }

    return nums.length;
}

function evalCond(num: number, condition: Instruction['condition']) {
    if (!condition)
        return true;

    if (condition.op === CONDITION.LT)
        return num < condition.val;

    return num > condition.val;
}

function sourceNum(num: number, ins: Instruction) {
    if (ins.op == OPERATION.ADD)
        return num - ins.val;

    return ins.val - num;
}