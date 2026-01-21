import { co, z } from "jazz-tools";

export const Band = co.map({
    name: z.string(), // Zod primitive type
});

export const Festival = co.list(Band);

export const JazzFestAccountRoot = co.map({ // map is like object
    myFestival: Festival,
});

export const JazzFestAccount = co
    .account({
        root: JazzFestAccountRoot, // root is private data associated with an account
        profile: co.profile(), // profile is public data associated with an account
    })
    .withMigration((account) => { // migrations run when the account is created and every time user logs in
        if (!account.$jazz.has("root")) {
            account.$jazz.set("root", {
                myFestival: [],
            });
        }
    });