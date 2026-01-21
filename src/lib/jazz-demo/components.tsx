import { useAccount } from "jazz-tools/react";
import { JazzFestAccount } from "./schema";
import { useState } from "react";


export function NewBand() {
    const me = useAccount(JazzFestAccount, {
        resolve: { root: { myFestival: true } },
    });
    const [name, setName] = useState("");

    const handleSave = () => {
        if (!me.$isLoaded) return;
        me.root.myFestival.$jazz.push({ name });
        setName("");
    };

    return (
        <div>
            <input
                type="text"
                value={name}
                placeholder="Band name"
                onChange={(e) => setName(e.target.value)}
            />
            <button type="button" onClick={handleSave}>
                Add
            </button>
        </div>
    );
}

export function Festival() {
    const me = useAccount(JazzFestAccount, {
        resolve: {
            root: {
                myFestival: {
                    $each: true
                }
            }
        },
    });
    if (!me.$isLoaded) return null;
    return (
        <ul>
            {me.root.myFestival.map(
                (band) => band && <li key={band.$jazz.id}>{band.name}</li>,
            )}
        </ul>
    );
}