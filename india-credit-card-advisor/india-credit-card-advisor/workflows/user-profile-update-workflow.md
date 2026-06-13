# User Profile Update Workflow

1. User asks to save or update local preferences.
2. Load `data/runtime-config.json` and resolve the runtime user-data directory.
3. Reject or redact sensitive data before saving or echoing details.
4. If runtime profile has `consent_to_store_locally: true`, save safe facts automatically; otherwise confirm local storage.
5. Save only safe fields: card names/types, issuer, network, broad usage category, approximate spend, annual-fee comfort, renewal month, benefit preferences, and notes.
6. Update timestamps.
7. Confirm saved fields and state that sensitive fields were not stored.
