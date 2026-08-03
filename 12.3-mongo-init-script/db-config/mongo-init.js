const keyValueDb = process.env.KEY_VALUE_DB || "key_value_db";
const user = process.env.KEY_VALUE_USER || "key_value_user";
const password = process.env.KEY_VALUE_PASSWORD || "key_value_password";

print("Initializing key-value DB user");

const dbInstance = db.getSiblingDB(keyValueDb);

dbInstance.createUser({
  user: user,
  pwd: password,
  roles: [
    {
      role: "readWrite",
      db: keyValueDb
    }
  ]
});
