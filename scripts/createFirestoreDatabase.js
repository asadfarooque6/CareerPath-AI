require("dotenv").config();
const { GoogleAuth } = require("google-auth-library");

async function createDatabase() {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n");

  const auth = new GoogleAuth({
    credentials: {
      project_id: projectId,
      client_email: clientEmail,
      private_key: privateKey
    },
    scopes: ["https://www.googleapis.com/auth/cloud-platform"]
  });

  const client = await auth.getClient();
  const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases?databaseId=(default)`;

  const body = {
    type: "FIRESTORE_NATIVE",
    locationId: "asia-south1"
  };

  const response = await client.request({
    url,
    method: "POST",
    data: body
  });

  console.log("Create database request submitted:", response.status);
  console.log(JSON.stringify(response.data, null, 2));
}

createDatabase().catch((error) => {
  const details = error.response?.data || error.message;
  console.error("Failed to create Firestore database:", details);
  process.exit(1);
});
