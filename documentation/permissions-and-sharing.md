
from
https://jazz.tools/docs/react/permissions-and-sharing/overview

Every CoValue has an owner, which can is a `Group` (legacy support for owner being an `Account`)

a group can have members with each of these roles: `admin, manager, writer, writeOnly, reader` (see docs for more details) (main roles are `reader`, `writer`, `admin`) or it can have other groups as members (`extend`), which copies that group's members' permission

when creating a covalue that references other covalues (also being created), jazz automatically makes the parent covalue's group a member of the referenced covalues' owner group

one way to share / modify permissions of a covalue, is for an admin (/manager presumably)
to call `createInviteLink(aCoValue, role)` which creates a link `{baseUrl}#/invite/co_{covalue_id}/inviteSecret_{inviteSecret}`
and then on reciever call `useAcceptInvite({invitedObjectSchema:..., onAccept: (coValueId) => void});` which will read invite from url and add self to the group
(can also directly create invites on group covalues, and can also directly add members on groups)

Groups 


questions: 
- can we make the invite links expire?
    - no
    - doesn't this mean you can not revoke someone ever? (if they were added from secret invite link ) since they could just rejoin
    - someone on the jazz discord mentioned their solution to this:
        - to make an invite link for groupA
        - first make a group groupB, make an invite link for groupB
        - add groupB as a member of groupA
        - then to revoke the invite link for groupA revoke groupB's permission on groupA
            (people can still join groupB but that will not do anything)
            
        - seems a bit unesessarily complex imo they should just make invite links revokable. maybe could abstract this flow but idk
        - probably it's constraigned by cryptography. i wonder how groups work crptographically


Cryptography of it:
https://jazz.tools/docs/react/reference/encryption

read is done by shared symmetric decryption key, write is done by signing transactions


writing:
- All transactions are signed with your account's signing keypair
- Whether transactions are valid depends on your permissions in the Group that owns the CoValue

reading:
- groups have a shared read key
- All transactions in CoValues owned by that Group are encrypted with the current read key
    - (covalue has one parent group, however group can have other groups as members)
- When someone is removed from a Group, the read key rotates and gets revealed to all remaining members

how does read encryption key work with group members of groups
- doesn't say on that page, but i fi had to guess
- child/leafGroup read key is encrypted with parentGroup read key
- if parentGroup gets revoked, childGroup read key is rotated (good)
- so method described above should work securely...
- so how does inviteLink work?: probably also just encrypts group read key (and some other stuff to add you to write permissions)


addressing and streaming:
- did not fully understand these sections yet

can audit their code its linked in that docs page
crypto primitives import from cojson-core-wasm which I could not find... (not expert on monorepos though)
seem to have multiple crypto implementations depending on platform. i hope they are not rolling their own implementation, will look more later