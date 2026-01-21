import { createInviteLink, useAcceptInvite, useAccount } from "jazz-tools/react";
import { JazzFestAccount } from "./schema";
import { useState } from "react";
import { Festival as FestivalSchema } from "./schema";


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

export function FestivalComponent(props: { festivalId?: string }) {
    const me = useAccount(JazzFestAccount, {
        resolve: {
            root: {
                myFestival: {
                    $each: true
                }
            }
        },
    });
    const [inviteLink, setInviteLink] = useState<string>("");


    // accept invite from url # portion
    useAcceptInvite({
        invitedObjectSchema: FestivalSchema,
        onAccept: (festivalID: string) => {
            // router.push(`/festival/${festivalID}`);
            // todo
        },
    });




    if (!me.$isLoaded) return (<div>Loading Account ...</div>);

    // function handleInviteLinkClick() {
    //     const link = createInviteLink(me.root.myFestival, "writer");
    //     // gets the maybeLoaded type which causes issues... hopefully in real app we can handle this somewhere high up and assert its always loaded or something
    //     setInviteLink(link);
    // };
    const handleInviteLinkClick = () => {
        const link = createInviteLink(me.root.myFestival, "writer"); // adds invite secret to url after #
        setInviteLink(link);
    };


    return (
        <ul>
            {me.root.myFestival.map(
                (band) => band && <li key={band.$jazz.id}>{band.name}</li>,
            )}

            <input type="text" value={inviteLink} readOnly className="w-[50vw]" /> <br />
            <button type="button" onClick={handleInviteLinkClick}>Create Invite Link</button>
        </ul>
    );
}