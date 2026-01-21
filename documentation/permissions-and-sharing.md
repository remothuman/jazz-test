
from
https://jazz.tools/docs/react/permissions-and-sharing/overview

Every CoValue has an owner, which can is a `Group` (legacy support for owner being an `Account`)

a group can have members with each of these roles: `admin, manager, writer, writeOnly, reader` (see docs for more details) (main roles are `reader`, `writer`, `admin`)

one way to share / modify permissions of a covalue, is for an admin (/manager presumably)
to call `createInviteLink(aCoValue, role)` which creates a link `{baseUrl}#/invite/co_{covalue_id}/inviteSecret_{inviteSecret}`
and then on reciever call `useAcceptInvite({invitedObjectSchema:..., onAccept: (coValueId) => void});` which will read invite from url and add self to the group
(can also directly create invites on group covalues, and can also directly add members on groups)


questions: 
- how does permission tree-ing work (sharing a covalue that references other covalues, does it bubble down (seems to))
    - groups can contain other groups. seems like covalues that reference other covalues have parents group as one of their owners (still reading into this)
- can we make the invite links expire?
    - no
    - doesn't this mean you can not revoke someone ever? (if they were added from secret invite link )since they could just rejoin

