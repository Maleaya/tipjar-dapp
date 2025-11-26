# Security

## Threat Model

### Risks
- **Reentrancy**: Malicious contracts calling back into `withdraw`.
- **Spam**: Users sending large messages or many small tips to bloat state.
- **Front-running**: Not a major concern for this specific use case, but relevant for ordering.

## Mitigations

### Smart Contract
- **Checks-Effects-Interactions**: Used in `withdraw()` to prevent reentrancy.
- **Modifiers**: `onlyOwner` ensures only the owner can withdraw or change ownership.
- **Input Validation**: `tip()` requires `msg.value > 0`.

### Frontend
- **Input Sanitization**: Basic validation on message length.
- **Error Handling**: Try-catch blocks around contract calls.

## Auditing

Recommended tools for further security analysis:
- **Slither**: Static analysis framework.
- **MythX**: Security analysis service.

## Upgradeability

The current contract is **immutable**. To upgrade, a new contract must be deployed, and the frontend updated to point to the new address.
