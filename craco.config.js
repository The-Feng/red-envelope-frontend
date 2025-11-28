module.exports = {
  webpack: {
    configure: (webpackConfig) => {
      // 设置 fallback 为 false，表示这些是可选的依赖
      webpackConfig.resolve.fallback = {
        ...webpackConfig.resolve.fallback,
        "@base-org/account": false,
        "@coinbase/wallet-sdk": false,
        "@gemini-wallet/core": false,
        "@metamask/sdk": false,
        "porto": false,
        "porto/internal": false,
        "@safe-global/safe-apps-sdk": false,
        "@safe-global/safe-apps-provider": false,
        "@walletconnect/ethereum-provider": false,
      };

      // 忽略来自 @wagmi/connectors 的模块未找到错误
      webpackConfig.ignoreWarnings = [
        ...(webpackConfig.ignoreWarnings || []),
        {
          module: /node_modules\/@wagmi\/connectors/,
          message: /Module not found: Error: Can't resolve/,
        },
        {
          module: /node_modules\/@wagmi\/connectors/,
          message: /Can't resolve '@base-org\/account'/,
        },
        {
          module: /node_modules\/@wagmi\/connectors/,
          message: /Can't resolve '@coinbase\/wallet-sdk'/,
        },
        {
          module: /node_modules\/@wagmi\/connectors/,
          message: /Can't resolve '@gemini-wallet\/core'/,
        },
        {
          module: /node_modules\/@wagmi\/connectors/,
          message: /Can't resolve '@metamask\/sdk'/,
        },
        {
          module: /node_modules\/@wagmi\/connectors/,
          message: /Can't resolve 'porto'/,
        },
        {
          module: /node_modules\/@wagmi\/connectors/,
          message: /Can't resolve '@safe-global\/safe-apps-sdk'/,
        },
        {
          module: /node_modules\/@wagmi\/connectors/,
          message: /Can't resolve '@safe-global\/safe-apps-provider'/,
        },
        {
          module: /node_modules\/@wagmi\/connectors/,
          message: /Can't resolve '@walletconnect\/ethereum-provider'/,
        },
      ];

      return webpackConfig;
    },
  },
};

