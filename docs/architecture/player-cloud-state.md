# Player cloud state and world bootstrap

## Initial session

Restoring local authentication does not request player data. When the first GPS position is available, the game sends exactly one authenticated player-data request:

`POST /api/players/bootstrap`

The request contains the starting latitude and longitude. Do not call `GET /api/players/state` during this loading sequence; bootstrap already returns the player state, inventory, friends, and world snapshot. The backend resolves the player identity from the access token and returns the initial player state, inventory, friends, and world snapshot together. The player state is returned at the response root; the world snapshot contains Access Points, dungeons, and nearby spawns.

The client normalizes the player state, inventory, and friends, stores the initial world snapshot, and applies it to the map after the map sources are ready. The first realtime position message marks the bootstrap snapshot as already loaded so the WebSocket does not fetch the same initial world again.

The loading screen remains active until the location, player session, map art, and initial points of interest are ready.

## Authentication token lifecycle

Login and refresh responses preserve Supabase's `expires_in` metadata and the access JWT's absolute `exp` claim. The JWT expiration is used only to schedule renewal; the backend remains responsible for validating the token.

While the app is visible, the client checks the current stored token every 30 seconds and refreshes it when 60 seconds or less remain. It also checks immediately when the app receives focus, is restored from the back-forward cache, or becomes visible again. The rotating refresh token and its replacement access token are persisted together after a successful refresh.

Concurrent refreshes using the same refresh token share one in-flight request. Player API requests also retain the one-time retry after a `401`, so requests can recover if a token expires between the proactive check and the API call. Transient network failures do not clear the local session.

## State cache

TanStack Query owns the authenticated player-state cache under:

`['player-cloud', 'state']`

The cache is memory-only. It is not persisted to local storage or IndexedDB, and the logout/session reset removes the query entry. Profile, collection, Digitamas, and session hooks read from the same query instead of maintaining mirrored copies of the cloud state.

Mutations update the cached player state from authoritative server responses. Automatic mutation retries are disabled; retryable gameplay actions keep their idempotency key for an explicit retry. Editable profile fields continue to use the existing batching and offline synchronization queue.

## Realtime updates and spatial caching

The authenticated WebSocket remains responsible for world snapshots, player presence, and friend actions/notifications. Friend list refreshes are requested over the same socket.

The Access Point repository continues to own spatial-cell memory caching, in-flight request deduplication, and versioned IndexedDB persistence. The TanStack Query cache does not duplicate that spatial cache.

## Boundaries

- The initial loading sequence must use only `POST /api/players/bootstrap` for player data. Never add a separate `GET /api/players/state` or inventory request to this sequence.
- Do not fetch the initial world snapshot again over realtime after the bootstrap payload has already been applied.
- Do not add a second query cache around the Access Point spatial repository.
- Keep the authenticated player cache in memory only and clear it when the player session ends.
