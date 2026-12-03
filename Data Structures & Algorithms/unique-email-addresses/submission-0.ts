class Solution {
    /**
     * @param {string[]} emails
     * @return {number}
     */
    numUniqueEmails(emails: string[]): number {
        const uniqueEmails = new Set<string>();

        for (const email of emails) {
            const [local, domain] = email.split("@");

            // Ignore everything after the first '+'
            const cleanedLocal = local.split("+")[0];

            // Remove all '.' from the local name
            const normalizedLocal = cleanedLocal.replace(/\./g, "");

            // Combine normalized local name with the original domain
            uniqueEmails.add(`${normalizedLocal}@${domain}`);
        }

        return uniqueEmails.size;
    }
}
