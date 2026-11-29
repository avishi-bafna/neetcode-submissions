class Solution {
    /**
     * @param {string} pattern
     * @param {string} s
     * @return {boolean}
     */
    wordPattern(pattern: string, s: string): boolean {
        const words = s.split(" ");

        if (pattern.length !== words.length) {
            return false;
        }

        const map = new Map<string, string>();
        const set = new Set<string>();

        for (let i = 0; i < pattern.length; i++) {
            const ch = pattern[i];
            const word = words[i];

            if (map.has(ch)) {
                if (map.get(ch) !== word) {
                    return false;
                }
            } else {
                if (set.has(word)) {
                    return false;
                }

                map.set(ch, word);
                set.add(word);
            }
        }

        return true;
    }
}
