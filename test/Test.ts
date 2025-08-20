import assert from "assert";
import { 
  TestHelpers,
  PrincipleToken_Approval
} from "generated";
const { MockDb, PrincipleToken } = TestHelpers;

describe("PrincipleToken contract Approval event tests", () => {
  // Create mock db
  const mockDb = MockDb.createMockDb();

  // Creating mock for PrincipleToken contract Approval event
  const event = PrincipleToken.Approval.createMockEvent({/* It mocks event fields with default values. You can overwrite them if you need */});

  it("PrincipleToken_Approval is created correctly", async () => {
    // Processing the event
    const mockDbUpdated = await PrincipleToken.Approval.processEvent({
      event,
      mockDb,
    });

    // Getting the actual entity from the mock database
    let actualPrincipleTokenApproval = mockDbUpdated.entities.PrincipleToken_Approval.get(
      `${event.chainId}_${event.block.number}_${event.logIndex}`
    );

    // Creating the expected entity
    const expectedPrincipleTokenApproval: PrincipleToken_Approval = {
      id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
      owner: event.params.owner,
      spender: event.params.spender,
      value: event.params.value,
    };
    // Asserting that the entity in the mock database is the same as the expected entity
    assert.deepEqual(actualPrincipleTokenApproval, expectedPrincipleTokenApproval, "Actual PrincipleTokenApproval should be the same as the expectedPrincipleTokenApproval");
  });
});
