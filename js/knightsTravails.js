export function knightMoves (start, end){

    let hadGoon = [start];
    
    let root = new Node(start);
    let queue = [root];
    
    let p = root;
    let current = p.value;

    while (current[0] !== end[0] || current[1] !== end[1]){
        p = queue.shift();
        current = p.value;

        // 对每个可能的下一步，先加入树并记录
        getNextPlace(current).forEach(place => {
            //如果没有被记录过，则添加记录，并加入到树中
            if (isNoGone(place, hadGoon)){
                hadGoon.push(place);
                p.nexts.push(new Node(place, p));
            }
        })

        // 从树中获取队列
        p.nexts.forEach(e => {
            queue.push(e);
        })
    }

    let bacArr = [];
    while (p.father != null){
        bacArr.push(p.value);
        p = p.father;
    }
    
    bacArr.push(start);
    return bacArr.reverse();
}

class Node{
    constructor(value,  father = null, nexts = []){
        this.value = value;
        this.father = father;
        this.nexts = nexts;
    }
}

function isNoGone(place, arr) {
    return !arr.some(e => e[0] === place[0] && e[1] === place[1]);
}

function getNextPlace(start) {
    const [x, y] = start;

    const moves = [
        [1, 2],
        [2, 1],
        [-1, 2],
        [-2, 1],
        [1, -2],
        [2, -1],
        [-1, -2],
        [-2, -1],
    ];

    return moves
        .map(([dx, dy]) => [x + dx, y + dy])
        .filter(([nx, ny]) => nx >= 0 && nx <= 7 && ny >= 0 && ny <= 7);
}