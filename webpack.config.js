const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const { VueLoaderPlugin } = require('vue-loader');
const webpack = require('webpack');

const publicPath = process.env.PUBLIC_PATH || '/';
const isGitHubPages = process.env.GITHUB_PAGES === 'true';

module.exports = {
  entry: './main.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'assets/[name].[contenthash].js',
    assetModuleFilename: 'assets/[name][ext]',
    publicPath,
    clean: true
  },
  resolve: {
    alias: {
      '@': __dirname,
      vue$: 'vue/dist/vue.esm.js'
    },
    extensions: ['.js', '.vue', '.json']
  },
  module: {
    rules: [
      {
        test: /\.vue$/,
        loader: 'vue-loader'
      },
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: [['@babel/preset-env', { targets: 'defaults' }]]
          }
        }
      },
      {
        test: /\.css$/,
        include: /node_modules[\\/]element-ui[\\/]lib[\\/]theme-chalk[\\/]/,
        use: [
          'vue-style-loader',
          'css-loader'
        ]
      },
      {
        test: /\.css$/,
        exclude: /node_modules[\\/]element-ui[\\/]lib[\\/]theme-chalk[\\/]/,
        use: [
          'vue-style-loader',
          {
            loader: 'css-loader',
            options: { url: false }
          }
        ]
      },
      {
        test: /\.scss$/,
        use: [
          'vue-style-loader',
          {
            loader: 'css-loader',
            options: { url: false }
          },
          'sass-loader'
        ]
      },
      {
        test: /\.(png|jpe?g|gif|svg|webp|woff2?|ttf|eot)$/i,
        type: 'asset/resource'
      }
    ]
  },
  plugins: [
    new VueLoaderPlugin(),
    new webpack.DefinePlugin({
      'process.env.PUBLIC_PATH': JSON.stringify(publicPath),
      'process.env.GITHUB_PAGES': JSON.stringify(isGitHubPages)
    }),
    new CopyWebpackPlugin({
      patterns: [
        {
          from: path.resolve(__dirname, 'views/iwfres'),
          to: 'iwfres'
        },
        {
          from: path.resolve(__dirname, 'service/watchPointerIDWxx'),
          to: 'watchPointerIDWxx'
        },
        {
          from: path.resolve(__dirname, 'node_modules/element-ui/lib/theme-chalk/fonts'),
          to: 'fonts'
        }
      ]
    }),
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, 'index.html')
    })
  ],
  devServer: {
    client: {
      overlay: {
        errors: true,
        warnings: false
      }
    },
    host: '127.0.0.1',
    port: 8080,
    historyApiFallback: true,
    hot: true,
    open: false
  }
};
