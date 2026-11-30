class Solution {
    /**
     * @param {string} boxes
     * @return {number[]}
     */
    minOperations(boxes: string): number[] {
        const n = boxes.length;
        const answer: number[] = new Array(n).fill(0);

        let balls = 0;
        let moves = 0;

        // Left to right
        for (let i = 0; i < n; i++) {
            answer[i] += moves;

            if (boxes[i] === '1') {
                balls++;
            }

            moves += balls;
        }

        balls = 0;
        moves = 0;

        // Right to left
        for (let i = n - 1; i >= 0; i--) {
            answer[i] += moves;

            if (boxes[i] === '1') {
                balls++;
            }

            moves += balls;
        }

        return answer;
    }
}
