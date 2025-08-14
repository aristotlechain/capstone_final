// mongo-init.js
db = db.getSiblingDB('lotlock_db');
db.roles.insertMany([
    {name: "ROLE_FARMER"},
    {name: "ROLE_PROCESSOR"},
    {name: "ROLE_DISTRIBUTOR"},
    {name: "ROLE_RETAILER"},
    {name: "ROLE_ADMIN"},
    {name: "ROLE_ONBOARDING"},
    {name: "ROLE_CONSUMER"},
    {name: "ROLE_GOVERNMENT"},
    {name: "ROLE_CVO"},
    {name: "ROLE_SUSTAINABILITY_AUDITOR"}
]);