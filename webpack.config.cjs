const HtmlWebpackPlugin = require('html-webpack-plugin')
const CopyWebpackPlugin = require('copy-webpack-plugin')
const path = require('path')

module.exports = {
  mode: 'development',
  // mode: 'production',
  entry: {
    main: './src/index.js', // Entry point
    booking: './assets/js/booking/booking.js',
    login: './assets/js/login/login.js',
    register: './assets/js/login/register.js',
    payment: './assets/js/payment/payment.js',
    proclass: './assets/js/proclass/proclass.js',
    propack: './assets/js/propack/propack.js',
    topup: './assets/js/topup/topup.js',
  },

  output: {
    filename: 'assets/js/[name].bundle.js',
    path: path.resolve(__dirname, 'dist'),
    clean: true, // Clean the dist folder on each build
  },
  devServer: {
    static: path.join(__dirname, 'dist'),
    hot: true,
    port: 3000, // Webpack Dev Server will run on port 3000
  },
  module: {
    rules: [
      {
        test: /\.m?js$/,
        exclude: /(node_modules|bower_components)/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env'],
          },
        },
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'],
      },
      {
        test: /\.scss$/, // SCSS handling
        use: [
          'style-loader', // Inject CSS into DOM
          'css-loader', // Resolve CSS imports
          'sass-loader', // Compile SCSS to CSS
        ],
      },
      {
        test: /\.(png|jpg|jpeg|gif|svg)$/, // Handle assets like images
        type: 'asset/resource',
        generator: {
          filename: 'assets/images/[name][ext]', // Store images in dist/assets/images
        },
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      filename: 'index.html',
      template: 'src/index.html',
      favicon: 'src/favicon.ico',
      chunks: ['main'],
    }),
    new HtmlWebpackPlugin({
      filename: 'booking.html',
      template: 'src/screen/booking/booking.html',
      favicon: 'src/favicon.ico',
      chunks: ['booking'],
    }),
    new HtmlWebpackPlugin({
      filename: 'login.html',
      template: 'src/screen/login/login.html',
      favicon: 'src/favicon.ico',
      chunks: ['login'],
    }),
    new HtmlWebpackPlugin({
      filename: 'register.html',
      template: 'src/screen/login/register.html',
      favicon: 'src/favicon.ico',
      chunks: ['register'],
    }),
    new HtmlWebpackPlugin({
      filename: 'payment.html',
      template: 'src/screen/payment/payment.html',
      favicon: 'src/favicon.ico',
      chunks: ['payment'],
    }),
    new HtmlWebpackPlugin({
      filename: 'proclass.html',
      template: 'src/screen/proclass/proclass.html',
      favicon: 'src/favicon.ico',
      chunks: ['proclass'],
    }),
    new HtmlWebpackPlugin({
      filename: 'propack.html',
      template: 'src/screen/propack/propack.html',
      favicon: 'src/favicon.ico',
      chunks: ['propack'],
    }),
    new HtmlWebpackPlugin({
      filename: 'topup.html',
      template: 'src/screen/topup/topup.html',
      favicon: 'src/favicon.ico',
      chunks: ['topup'],
    }),
    new CopyWebpackPlugin({
      patterns: [
        { from: 'assets/styles', to: 'assets/styles' },
        { from: 'assets/images', to: 'assets/images' },
      ],
    }),
  ],
  devtool: 'source-map', // Enable source maps for easier debugging
}
