// Replace this adapter only after confirming an authorised BSVG/VRB API/feed.
// Never report guessed departures as live information.
async function findNextJourney({ from, to, when }) {
  return {
    configured: false,
    message: "The Braunschweig transport data provider has not been configured yet."
  };
}
module.exports = { findNextJourney };
