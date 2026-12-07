// What this player can render, sent with every lesson and curriculum request.
// List only what is implemented: the backend refuses (409) any lesson that
// needs more, instead of sending content we would show wrongly. Grow these
// lists as renderers ship.
const PLAYER_CAPABILITIES = {
  player_version: "0.1.0",
  packs: ["core"],
  block_types: ["prose", "heading", "callout", "up_next"],
  interaction_types: ["choice"],
  runtimes: [],
};

// The `capabilities` query value: the object serialized once, then URL-encoded.
export const CAPABILITIES_QUERY = encodeURIComponent(JSON.stringify(PLAYER_CAPABILITIES));
