# Friends and gifts

## Friend profiles

The friends list opens a read-only profile for the selected player. It reuses the identity and activity presentation from the local player profile, including daily activity streaks, but does not expose EXP, level progression, or player metrics. The local player's profile remains the only place where those statistics are displayed.

Removing a friend is available only from that friend's profile. The floating actions are ordered with Gift above Remove Friend. The friends list shows a dated “gift to open” line for incoming pending gifts and a dated “gift sent / waiting for opening” line for outgoing pending gifts. Both can appear for the same friend when gifts are pending in both directions.

## Gifts

Access Points add one available gift to `profile.availableGifts`, up to a maximum of 20. The count is part of the player profile and is not stored as a row in `player_inventory`. The Items screen reads this profile balance. Sending a gift consumes one available gift and creates a pending gift for an accepted friend. The recipient must open it before the gift is credited. A sender cannot send another gift to the same friend while their previous gift is pending, and can send that friend at most one gift per calendar day in the `America/Sao_Paulo` timezone. The reverse direction is independent, so both friends may send each other a gift on the same day.

Opening a gift grants:

- 100 EXP
- 10 Digital Energy
- 1 Digitama, provided the recipient has fewer than 9 Digitamas

If the Digitama capacity is full, EXP and Digital Energy are still granted and the Digitama reward is omitted. The gift's pending state, sender inventory decrement, recipient state update, and reward credit are handled by backend transactions.

The public friend-profile response contains the friend's ID and name, the viewer's `availableGifts` count, and whether a gift is pending from the viewer or to the viewer. It does not expose the friend's EXP, inventory, Digitamas, or metrics.

## API

- `GET /api/players/friends/:friendId/profile` — read-only friend identity and gift state.
- `POST /api/players/friends/:friendId/gifts` — send a gift.
- `POST /api/players/friends/:friendId/gifts/open` — open a gift received from that friend.
- Friend removal continues through the authenticated realtime `friends.action` message with `action: remove` and the friendship ID.
