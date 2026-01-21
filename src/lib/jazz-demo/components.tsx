import { createInviteLink, useAcceptInvite, useAccount, useCoState } from "jazz-tools/react";
import { JazzFestAccount } from "./schema";
import { useState } from "react";
import { Festival as FestivalSchema, Band as BandSchema } from "./schema";
import { useNavigate } from "@tanstack/react-router";


export function NewBand(props: { festivalId?: string }) {
    const me = useAccount(JazzFestAccount, {
        resolve: { root: { myFestival: true } },
    });
    const festivalId = props.festivalId ??
        (me.$isLoaded && me.root.$isLoaded
            ? me.root.myFestival.$jazz.id
            : undefined);
    const festival = useCoState(FestivalSchema, festivalId);
    const [name, setName] = useState("");

    const handleSave = () => {
        if (!festival.$isLoaded) return;
        festival.$jazz.push({ name });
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
            <button type="button" onClick={handleSave} >
                Add
            </button>
        </div>
    );
}

/** if no festivalId, will use the account's festival */
export function FestivalComponent(props: { festivalId?: string }) {
    const navigate = useNavigate()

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
            // go to festival page
            navigate({ to: "/jazzdemo/{-$festivalId}", params: { festivalId: festivalID } });
        },
    });


    const festivalId = props.festivalId ?? (me.$isLoaded ? me.root.myFestival.$jazz.id : undefined);
    const festival = useCoState(FestivalSchema, festivalId); // useCoState is a hook to get the state of a CoValue

    if (!festival.$isLoaded) return (<div>Loading Festival ...</div>); // either waiting for festival to load, or for account to load

    function handleInviteLinkClick() {
        if (!festival.$isLoaded) return; // should not happen since we don't load this ui for festival not loaded. will look into cleaner way so we don't have to always check it - maybe can create useSuspenseCoState, and/or preload higher up (like react query))

        const link = createInviteLink(festival, "writer"); // adds invite secret to url after #
        setInviteLink(link);
    };


    return (
        <>
            {/* <ul>
                {festival.map(
                    // hmm example code did not have us make sure band is loaded. but it does work. maybe loading festival colist loads band as well? or does it, band &&. shouldn't it be bandisLoaded&&?
                    (band) => band && <li key={band.$jazz.id}>{band.name}</li>,
                )}
            </ul>
            <p>------</p> */}
            <ul>
                {festival.map(
                    (band) => <BandComponent key={band.$jazz.id} bandId={band.$jazz.id} />,
                )}
            </ul>
            <div>
                <button type="button" onClick={handleInviteLinkClick}>Create Invite Link</button>
                <input type="text" value={inviteLink} readOnly style={{ width: "20rem", marginLeft: ".5rem" }} />
            </div>
        </>
    );
}

export function BandComponent(props: { bandId: string }) {
    const band = useCoState(BandSchema, props.bandId);

    const [newBandName, setNewBandName] = useState('');

    if (!band.$isLoaded) return (<div>Loading Band ...</div>);

    const handleBandNameChange = () => {
        band.$jazz.set("name", newBandName);
    };

    return (
        <li style={{ display: "flex", flexDirection: "row", gap: "1rem" }} key={band.$jazz.id}>
            <p>{band.name}</p>
            <div>
                <input type="text" value={newBandName} placeholder="New Band Name" onChange={(e) => setNewBandName(e.target.value)} />
                <button type="button" onClick={handleBandNameChange}>Save</button>
            </div>
        </li>
    );

    // I want to see if someone not shared on the band but yes on the parent can still write to it
    // result: they can. ok it seems that the subvalues are owned by group including us as "extend" permission, (diff group than parent though). this is probably it being owned by parent group (https://jazz.tools/docs/react/permissions-and-sharing/cascading-permissions)
}