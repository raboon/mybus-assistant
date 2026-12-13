# MyBus Assistant — starter implementation

A self-hosted starter for a personal Braunschweig public-transport Alexa skill and web dashboard.

## Included
- Express API with PostgreSQL persistence for named places.
- Browser dashboard for adding, editing and deleting saved places.
- Alexa ASK SDK v2 Lambda handler for saving and listing places and requesting the next bus.
- Transit-provider adapter boundary. No live departure data is fabricated.

## Requirements
- Node.js 20+
- PostgreSQL 15+
- AWS account and Amazon Developer account
- HTTPS deployment for the API/dashboard
- A verified, authorised BSVG/VRB or other transport-data interface

## Run the API locally
1. Create a PostgreSQL database.
2. Copy `backend/.env.example` to `backend/.env` and set the values.
3. Execute `backend/sql/schema.sql`.
4. In `backend/`, run `npm install` and then `npm start`.
5. Open `http://localhost:3000`.

The dashboard requires the `WEB_API_TOKEN` configured in your environment. Keep it private.

## Alexa setup
1. Create a Custom skill in the Amazon Developer Console and choose a self-hosted AWS Lambda endpoint.
2. Upload `alexa/skill-package/interactionModels/custom/en-US.json` as the interaction model.
3. Deploy `alexa/lambda` as a Node.js 20 Lambda function.
4. Set `BACKEND_URL` to the public HTTPS API URL and `BACKEND_SECRET` to the same secret as `ALEXA_BACKEND_SECRET` in the backend.
5. Configure the Alexa skill endpoint with the Lambda ARN and test it.
6. Review and set the actual skill ID/production settings before release.

## Current limitation
Place management is implemented. Journey lookup intentionally responds that the transport provider is not configured until an authorised, stable data interface is confirmed and integrated. Do not assume a public BSVG/VRB developer API or invent departures.

## Security
- This is a single-owner development scaffold, not a production-hardened multi-user service.
- Use HTTPS and long random secrets.
- Never commit `.env` or real credentials.
- Saved home, family and friend addresses are sensitive. Store only necessary data and restrict dashboard access.
- Before public production use, add proper user authentication, per-user data ownership, rate limiting, validation and deletion/export controls.

## Next steps
1. Configure and secure deployment.
2. Verify BSVG/VRB data access and terms.
3. Implement geocoding, stop matching and nearest-stop selection.
4. Add verified departures with timestamps and scheduled-service fallback.
5. Add account linking if the skill is used by multiple Alexa users.
