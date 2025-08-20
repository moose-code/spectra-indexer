/*
 * Please refer to https://docs.envio.dev for a thorough guide on all Envio indexer features
 */
import {
  PrincipleToken,
  PrincipleToken_Approval,
  PrincipleToken_AuthorityUpdated,
  PrincipleToken_EIP712DomainChanged,
  PrincipleToken_FeeClaimed,
  PrincipleToken_Initialized,
  PrincipleToken_Mint,
  PrincipleToken_Paused,
  PrincipleToken_RatesStoredAtExpiry,
  PrincipleToken_Redeem,
  PrincipleToken_RewardsProxyChange,
  PrincipleToken_Transfer,
  PrincipleToken_Unpaused,
  PrincipleToken_YTDeployed,
  PrincipleToken_YieldClaimed,
  PrincipleToken_YieldUpdated,
} from "generated";

PrincipleToken.Approval.handler(async ({ event, context }) => {
  const entity: PrincipleToken_Approval = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    owner: event.params.owner,
    spender: event.params.spender,
    value: event.params.value,
  };

  context.PrincipleToken_Approval.set(entity);
});

PrincipleToken.AuthorityUpdated.handler(async ({ event, context }) => {
  const entity: PrincipleToken_AuthorityUpdated = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    authority: event.params.authority,
  };

  context.PrincipleToken_AuthorityUpdated.set(entity);
});

PrincipleToken.EIP712DomainChanged.handler(async ({ event, context }) => {
  const entity: PrincipleToken_EIP712DomainChanged = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
  };

  context.PrincipleToken_EIP712DomainChanged.set(entity);
});

PrincipleToken.FeeClaimed.handler(async ({ event, context }) => {
  const entity: PrincipleToken_FeeClaimed = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    user: event.params.user,
    redeemedIbts: event.params.redeemedIbts,
    receivedAssets: event.params.receivedAssets,
  };

  context.PrincipleToken_FeeClaimed.set(entity);
});

PrincipleToken.Initialized.handler(async ({ event, context }) => {
  const entity: PrincipleToken_Initialized = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    version: event.params.version,
  };

  context.PrincipleToken_Initialized.set(entity);
});

PrincipleToken.Mint.handler(async ({ event, context }) => {
  const entity: PrincipleToken_Mint = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    from: event.params.from,
    to: event.params.to,
    amount: event.params.amount,
  };

  context.PrincipleToken_Mint.set(entity);
});

PrincipleToken.Paused.handler(async ({ event, context }) => {
  const entity: PrincipleToken_Paused = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    account: event.params.account,
  };

  context.PrincipleToken_Paused.set(entity);
});

PrincipleToken.RatesStoredAtExpiry.handler(async ({ event, context }) => {
  const entity: PrincipleToken_RatesStoredAtExpiry = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    ibtRate: event.params.ibtRate,
    ptRate: event.params.ptRate,
  };

  context.PrincipleToken_RatesStoredAtExpiry.set(entity);
});

PrincipleToken.Redeem.handler(async ({ event, context }) => {
  const entity: PrincipleToken_Redeem = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    from: event.params.from,
    to: event.params.to,
    amount: event.params.amount,
  };

  context.PrincipleToken_Redeem.set(entity);
});

PrincipleToken.RewardsProxyChange.handler(async ({ event, context }) => {
  const entity: PrincipleToken_RewardsProxyChange = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    oldRewardsProxy: event.params.oldRewardsProxy,
    newRewardsProxy: event.params.newRewardsProxy,
  };

  context.PrincipleToken_RewardsProxyChange.set(entity);
});

PrincipleToken.Transfer.handler(async ({ event, context }) => {
  const entity: PrincipleToken_Transfer = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    from: event.params.from,
    to: event.params.to,
    value: event.params.value,
  };

  context.PrincipleToken_Transfer.set(entity);
});

PrincipleToken.Unpaused.handler(async ({ event, context }) => {
  const entity: PrincipleToken_Unpaused = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    account: event.params.account,
  };

  context.PrincipleToken_Unpaused.set(entity);
});

PrincipleToken.YTDeployed.handler(async ({ event, context }) => {
  const entity: PrincipleToken_YTDeployed = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    yt: event.params.yt,
  };

  context.PrincipleToken_YTDeployed.set(entity);
});

PrincipleToken.YieldClaimed.handler(async ({ event, context }) => {
  const entity: PrincipleToken_YieldClaimed = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    owner: event.params.owner,
    receiver: event.params.receiver,
    yieldInIBT: event.params.yieldInIBT,
  };

  context.PrincipleToken_YieldClaimed.set(entity);
});

PrincipleToken.YieldUpdated.handler(async ({ event, context }) => {
  const entity: PrincipleToken_YieldUpdated = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    user: event.params.user,
    yieldInIBT: event.params.yieldInIBT,
  };

  context.PrincipleToken_YieldUpdated.set(entity);
});
