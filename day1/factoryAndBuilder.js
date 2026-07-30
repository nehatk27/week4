// createUser
console.log("====createUser=====");
function createUser({ name, email, role = "viewer", createdAt = Date.now() }) {
  if (!name || typeof name !== "string" || name.trim() === "")
    throw new Error("name validation failed");

  if (!email || typeof email !== "string" || email.trim() === "")
    throw new Error("email validation failed");

  if (!role || typeof role !== "string" || role.trim() !== "viewer")
    throw new Error("role verification failed");
  if (!createdAt || typeof createdAt !== "number")
    throw new Error("time verification failed");

  return Object.freeze({
    id: crypto.randomUUID(),
    name,
    email,
    role,
    createdAt,
  });
}

try {
  const user1 = createUser({
    name: "neha",
    email: "aa@aa.com",
    role: "viewer",
  });
  console.log("before changing name:", user1);
  user1.name = "aami";
  console.log("after changing name(no change will happen):", user1);
} catch (err) {
  console.log("Error:", err.message);
}

// QueryBuilder
console.log("\n====QueryBuilder=====");
class QueryBuilder {
  constructor() {
    this.query = { from: null, select: null, where: null, limit: null };
  }

  from(table) {
    this.query.from = table;
    return this;
  }
  select(fields) {
    this.query.select = fields;
    return this;
  }
  where(condition) {
    this.query.where = condition;
    return this;
  }
  limit(n) {
    this.query.limit = n;
    return this;
  }

  build() {
    const parts = [];
    if (Array.isArray(this.query.select)) {
      parts.push(`SELECT ${this.query.select.join(", ")}`);
    } else {
      parts.push(`SELECT *`);
    }

    if (this.query.from) {
      parts.push(`FROM ${this.query.from} `);
    }

    if (this.query.where) {
      parts.push(`WHERE ${this.query.where}`);
    }

    if (this.query.limit) {
      parts.push(`LIMIT ${this.query.limit}`);
    }

    return parts.join(" ") + ";";
  }
}

const finalQuery = new QueryBuilder()
  .from("users")
  .select(["id", "name", "email"])
  .where("id=5")
  .limit(1)
  .build();

console.log(finalQuery); // SELECT id, name, email FROM users  WHERE id=5 LIMIT 1;

// createNotification
console.log("\n====createNotification=====");
function createNotification({
  type = "Email",
  message = "Hello!",
  duration = 3000,
  dismissible = true,
} = {}) {
  return {
    type,
    message,
    duration,
    dismissible,
    show() {
      console.log(`${this.type} Notification Sent!`);
      console.log(`Message: "${this.message}"`);
      console.log(`This alert expires in ${this.duration / 1000} seconds.`);
    },
  };
}

createNotification().show(); // with default values
// Email Notification Sent!
// Message: "Hello!"
// This alert expires in 3 seconds.

createNotification({
  type: "WhatsApp",
  message: "Your package has arrived!",
  duration: 5000,
}).show();
// WhatsApp Notification Sent!
// Message: "Your package has arrived!"
// This alert expires in 5 seconds.
