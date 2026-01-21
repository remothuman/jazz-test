
from
https://jazz.tools/docs/react/permissions-and-sharing/overview

Every CoValue has an owner, which can is a `Group` (legacy support for owner being an `Account`)

a group can have members with each of these roles: `admin, manager, writer, writeOnly, reader` (see docs for more details) (main roles are `reader`, `writer`, `admin`)

one way to share / modify permissions of a covalue, is for an admin (/manager presumably)
to call `createInviteLink(aCoValue, role)` which creates a link `{baseUrl}#/invite/co_{covalue_id}/inviteSecret_{inviteSecret}`
and then on reciever call `useAcceptInvite({invitedObjectSchema:..., onAccept: (coValueId) => void});` which will read invite from url and add self to the group

permissions appear to bubble down. if you are shared on a covalue that references another covalue, you can view that other covalue despite having no permissions on it. (still investigating this)