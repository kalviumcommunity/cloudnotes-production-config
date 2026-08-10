# CloudNotes Production Configuration

CloudNotes is a small Node.js web application that is being prepared for
deployment to a production cloud environment. The application has already
been built. The infrastructure has already been described using
configuration files.

**The environment contains exactly three deliberate cloud-configuration
errors.** Your job is to investigate, identify, fix, and verify them.

> You do **not** need a GCP account or cloud billing for this assignment.
> Everything is simulated locally using Node.js configuration files and
> validation scripts.

---

## What You Are Fixing

The repository simulates a production CloudNotes deployment using JSON
configuration files:

| Area      | File                          |
| --------- | ----------------------------- |
| VM        | `config/vm-config.json`       |
| Network   | `config/network-config.json`  |
| Firewall  | `config/firewall-config.json` |
| Storage   | `config/storage-config.json`  |
| Database  | `config/database-config.json` |

Three of these areas contain a single incorrect setting each. Everything
else is already correct.

---

## Learning Goal

Practice the cloud troubleshooting workflow:

**Inspect → Identify → Fix → Verify**

You will reason about VM/VPC networking, least-privilege firewall rules,
and managed storage/database configuration — without provisioning any real
cloud resources.

---

## What You Need

* Node.js 18 or newer
* A terminal
* This repository

No cloud account. No billing. No CLI tools. No Docker.

---

## Setup

```bash
git clone https://github.com/kalviumcommunity/cloudnotes-production-config.git
cd cloudnotes-production-config
npm install
```

---

## Step 1 — Run the Validator

Run the full validation to see the current state:

```bash
npm run validate
```

You will see **three areas fail**. Each validator explains what it expected
and what it found. Read the output carefully — it tells you which file to
inspect and what the intended value should represent.

You can also run each area on its own:

```bash
npm run validate:vm
npm run validate:network
npm run validate:firewall
npm run validate:storage
npm run validate:database
```

---

## Task 1 — VM and VPC

CloudNotes is mapped to a VM-based deployment, but the network mapping is
wrong.

1. Inspect `config/vm-config.json` and `config/network-config.json`.
2. Run:

   ```bash
   npm run validate:vm
   npm run validate:network
   ```
3. Identify the incorrect setting. The VM must be attached to the subnet
   that belongs to the intended `cloudnotes-vpc` network.
4. Fix the value in the configuration file.
5. Re-run the validators until both report **PASS**.

---

## Task 2 — Firewall

CloudNotes must be reachable on its application port, and only that port,
following a least-privilege approach.

1. Inspect `config/firewall-config.json`.
2. Run:

   ```bash
   npm run validate:firewall
   ```
3. Identify the incorrect rule. The rule must allow the CloudNotes
   application traffic while keeping SSH restricted and avoiding
   unnecessary open ports.
4. Fix the value in the configuration file.
5. Re-run the validator until it reports **PASS**.

> Do **not** "fix" this by opening every port or exposing administrative
> ports to `0.0.0.0/0`.

---

## Task 3 — Storage and Database

CloudNotes stores assets in Cloud Storage and data in a managed database.

1. Inspect `config/storage-config.json` and `config/database-config.json`.
2. Run:

   ```bash
   npm run validate:storage
   npm run validate:database
   ```
3. One of these two files contains an incorrect setting. The other is
   already correct — the validator will confirm it. Identify the storage
   lifecycle problem and fix it so the intended retention policy is applied.
4. Re-run the validators until both report **PASS**.

> Database credentials must be sourced from the environment, never
> hard-coded in application source code.

---

## Final Validation

When you believe everything is fixed, run the full validation and the test
suite:

```bash
npm run validate
npm test
```

A successful run looks like this:

```text
VM Configuration        PASS
Network Configuration   PASS
Firewall Configuration  PASS
Storage Configuration   PASS
Database Configuration  PASS

----------------------------------------
All CloudNotes configuration checks PASS
----------------------------------------
```

---

## Screenshot Requirements

Capture **exactly five screenshots**. Each must clearly show the relevant
command, configuration, or validation result.

### Screenshot 1 — VM and Network Diagnosis

Show the broken VM/network configuration and the validation command used to
identify the problem.

> Screenshot 1 — VM and VPC configuration inspected and the configuration error identified.

### Screenshot 2 — VM and Network Fixed

Show the corrected configuration and successful validation:

```bash
node scripts/validate-vm.js
node scripts/validate-network.js
```

> Screenshot 2 — VM, VPC and subnet configuration repaired and validated successfully.

### Screenshot 3 — Firewall Repair

Show the firewall configuration and successful validation:

```bash
node scripts/validate-firewall.js
```

> Screenshot 3 — CloudNotes firewall configuration repaired using the required application access.

### Screenshot 4 — Storage and Database Repair

Show the corrected storage/database configuration and validation:

```bash
node scripts/validate-storage.js
node scripts/validate-database.js
```

> Screenshot 4 — Cloud Storage lifecycle and managed database configuration validated successfully.

### Screenshot 5 — Final CloudNotes Validation

Run the complete validation showing every area passing:

```bash
npm run validate
```

> Screenshot 5 — Final CloudNotes Module 2 configuration validation completed successfully.

---

## Submission

Submit **one PDF file** containing exactly five screenshots, in this order:

1. VM and Network Diagnosis
2. VM and Network Fixed
3. Firewall Repair
4. Storage and Database Repair
5. Final CloudNotes Validation
