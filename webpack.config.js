const path = require('path');
const CompressionPlugin = require('compression-webpack-plugin');
const { execFileSync } = require('child_process');

class CommittedDistIconsPlugin {
  apply(compiler) {
    compiler.hooks.thisCompilation.tap('CommittedDistIconsPlugin', compilation => {
      compilation.hooks.processAssets.tap(
        { name: 'CommittedDistIconsPlugin', stage: compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_SUMMARIZE },
        () => {
          const icons = compilation.getAssets().map(asset => asset.name)
            .filter(name => /\.(?:png|jpe?g|gif|webp|svg|avif|ico)$/i.test(name));
          if (!icons.length) return;
          let committed;
          try {
            committed = new Set(execFileSync('git', ['ls-tree', '-r', '-z', '--name-only', 'HEAD', '--', 'dist/'],
              { cwd: __dirname, encoding: 'utf8' }).split('\0'));
          } catch (error) {
            compilation.errors.push(new Error(`Cannot verify committed dist icons: ${error.message}`));
            return;
          }
          for (const icon of icons) {
            const name = `dist/${icon}`;
            if (!committed.has(name)) compilation.errors.push(new Error(`Required icon is not committed: ${name}`));
          }
        }
      );
    });
  }
}

module.exports = {
  mode: 'development',
  entry: {
    calculator: './src/main.ts',
    statistics: './src/statistics.ts'
  },
  plugins: [new CommittedDistIconsPlugin()],
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: '[name].bundle.js',
    charset: true
  },
  module: {
    rules: [
      { 
        test: /\.tsx?$/, 
        use: 'ts-loader',
        exclude: /node_modules/
      },
      { 
        test: /\.html$/, 
        use: { loader: 'html-loader', options: { sources: false } }
      }
    ],
  },
  resolve: {
    extensions: ['.tsx', '.ts', '.js'],
    alias: {
        "knockout-amd-helpers": path.join( __dirname, "js/knockout-amd-helpers.min.js" ),
        "knockout": path.join( __dirname, "js/knockout-min.js" ),
    }
  },
  devServer: {
    static: {
      directory: __dirname,
      watch: {
        ignored: ['**/node_modules/**', '**/test-results/**', '**/dist/**']
      },
      staticOptions: {
        ignore: ['**/test-results/**']
      }
    },
    compress: true,
    port: 8080,
    open: false,
    hot: false,
    client: {
      overlay: false, // Disable error overlay so it doesn't interfere with tests
    },
    devMiddleware: {
      writeToDisk: true,
    },
  },
  optimization: {
	  minimize: true
  },
  watchOptions: {
    ignored: ['**/node_modules/**', '**/test-results/**']
  }
};
