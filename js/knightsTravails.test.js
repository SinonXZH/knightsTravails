import { knightMoves } from "./knightsTravails";

// 辅助函数：判断从 from 到 to 是否是合法的骑士移动
function isKnightMove(from, to) {
  const dx = Math.abs(from[0] - to[0]);
  const dy = Math.abs(from[1] - to[1]);
  return (dx === 1 && dy === 2) || (dx === 2 && dy === 1);
}

describe('knightMoves', () => {
  test('返回值是一个二维数组，且每个元素都是长度为2的数组', () => {
    const result = knightMoves([0, 0], [1, 2]);
    expect(Array.isArray(result)).toBe(true);
    result.forEach(point => {
      expect(Array.isArray(point)).toBe(true);
      expect(point).toHaveLength(2);
    });
  });

  test('路径的第一个点是起点，最后一个点是终点', () => {
    const start = [0, 0];
    const end = [3, 3];
    const path = knightMoves(start, end);
    expect(path[0]).toEqual(start);
    expect(path[path.length - 1]).toEqual(end);
  });

  test('路径中每一步都是合法的骑士走法 (1,2) 或 (2,1)', () => {
    const start = [0, 0];
    const end = [7, 7];
    const path = knightMoves(start, end);
    for (let i = 0; i < path.length - 1; i++) {
      expect(isKnightMove(path[i], path[i + 1])).toBe(true);
    }
  });

  test(`从 [0,0] 到 [1,2] 的最短路径（1步）`, () => {
    const path = knightMoves([0, 0], [1, 2]);
    // 最短步数为1，包含起点和终点共2个点
    expect(path).toHaveLength(2);
    expect(path[0]).toEqual([0, 0]);
    expect(path[1]).toEqual([1, 2]);
    // 再确认一下步法
    expect(isKnightMove(path[0], path[1])).toBe(true);
  });

  test(`从 [0,0] 到 [3,3] 的最短路径（2步）`, () => {
    const path = knightMoves([0, 0], [3, 3]);
    // 已知最短步数为2，路径应有3个点
    expect(path).toHaveLength(3);
    expect(path[0]).toEqual([0, 0]);
    expect(path[2]).toEqual([3, 3]);
    // 可以接受两种可能之一
    const expectedPaths = [
      [[0, 0], [2, 1], [3, 3]],
      [[0, 0], [1, 2], [3, 3]]
    ];
    const pathMatches = expectedPaths.some(expected =>
      expected.every((point, i) => point[0] === path[i][0] && point[1] === path[i][1])
    );
    expect(pathMatches).toBe(true);
  });

  test(`从 [3,3] 到 [0,0] 的最短路径（2步，反向）`, () => {
    const path = knightMoves([3, 3], [0, 0]);
    expect(path).toHaveLength(3);
    expect(path[0]).toEqual([3, 3]);
    expect(path[2]).toEqual([0, 0]);
    const expectedPaths = [
      [[3, 3], [2, 1], [0, 0]],
      [[3, 3], [1, 2], [0, 0]]
    ];
    const pathMatches = expectedPaths.some(expected =>
      expected.every((point, i) => point[0] === path[i][0] && point[1] === path[i][1])
    );
    expect(pathMatches).toBe(true);
  });

  test(`从 [0,0] 到 [7,7] 的最短路径（6步）`, () => {
    const path = knightMoves([0, 0], [7, 7]);
    // 最短步数已知为6，路径长度7
    expect(path).toHaveLength(7);
    expect(path[0]).toEqual([0, 0]);
    expect(path[6]).toEqual([7, 7]);
    // 合法性验证已由之前的通用检查覆盖，这里可以再快速确认
    for (let i = 0; i < path.length - 1; i++) {
      expect(isKnightMove(path[i], path[i + 1])).toBe(true);
    }
  });

  test('当起点和终点相同时，应只返回起点本身', () => {
    const path = knightMoves([4, 4], [4, 4]);
    expect(path).toHaveLength(1);
    expect(path[0]).toEqual([4, 4]);
  });

  test('从 [0,0] 到 [0,1] 的最短路径（3步）', () => {
    const path = knightMoves([0, 0], [0, 1]);
    // 最短步数为3，路径长度应为4
    expect(path).toHaveLength(4);
    expect(path[0]).toEqual([0, 0]);
    expect(path[3]).toEqual([0, 1]);
    for (let i = 0; i < path.length - 1; i++) {
      expect(isKnightMove(path[i], path[i + 1])).toBe(true);
    }
  });
});