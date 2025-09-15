const HtmlWebpackPlugin = require('html-webpack-plugin')
const CopyWebpackPlugin = require('copy-webpack-plugin')
const path = require('path')

module.exports = {
  mode: 'development',
  // mode: 'production',
  entry: {
    main: './src/index.js', // Entry point
    booking: './assets/js/booking/booking.js',
    'booking-history': './assets/js/booking/booking-history.js',
    'booking-with-coach': './assets/js/booking/booking-with-coach.js',
    'coach-booking': './assets/js/coach/coach-booking.js',
    'coach-select': './assets/js/coach/coach-check-in.js',
    'coach-select-coach': './assets/js/coach/coach-review.js',
    login: './assets/js/login/login.js',
    register: './assets/js/login/register.js',
    updateprofile: './assets/js/login/updateprofile.js',
    payment: './assets/js/payment/payment.js',
    'payment-history': './assets/js/payment/payment-history.js',
    proclass: './assets/js/proclass/proclass.js',
    propack: './assets/js/propack/propack.js',
    topup: './assets/js/topup/topup.js',
  },

  output: {
    filename: 'assets/js/[name].bundle.js',
    path: path.resolve(__dirname, 'dist'),
    publicPath: '/',
    clean: true, // Clean the dist folder on each build
  },
  devServer: {
    static: path.join(__dirname, 'dist'),
    hot: true,
    port: 3000,
    historyApiFallback: {
      rewrites: [
        { from: /^\/$/, to: '/index.html' },
        { from: /^\/login$/, to: '/screen/login/login.html' },
        { from: /^\/register$/, to: '/screen/login/register.html' },
        { from: /^\/updateprofile$/, to: '/screen/login/updateprofile.html' },
        { from: /^\/booking$/, to: '/screen/booking/booking.html' },
        {
          from: /^\/booking\/history$/,
          to: '/screen/booking/booking-history.html',
        },
        {
          from: /^\/booking\/coach$/,
          to: '/screen/booking/booking-with-coach.html',
        },
        {
          from: /^\/coach\/booking$/,
          to: '/screen/coach/coach-booking.html',
        },
        {
          from: /^\/coach\/check-in$/,
          to: '/screen/coach/coach-check-in.html',
        },
        {
          from: /^\/coach\/review$/,
          to: '/screen/coach/coach-review.html',
        },
        { from: /^\/payment$/, to: '/screen/payment/payment.html' },
        {
          from: /^\/payment\/history$/,
          to: '/screen/payment/payment-history.html',
        },
        { from: /^\/proclass$/, to: '/screen/proclass/proclass.html' },
        { from: /^\/propack$/, to: '/screen/propack/propack.html' },
        { from: /^\/topup$/, to: '/screen/topup/topup.html' },
      ],
    },
    client: {
      overlay: false,
    }, // Webpack Dev Server will run on port 3000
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
      filename: 'screen/booking/booking.html',
      template: 'src/screen/booking/booking.html',
      favicon: 'src/favicon.ico',
      chunks: ['booking'],
    }),
    new HtmlWebpackPlugin({
      filename: 'screen/booking/booking-history.html',
      template: 'src/screen/booking/booking-history.html',
      favicon: 'src/favicon.ico',
      chunks: ['booking-history'],
    }),
    new HtmlWebpackPlugin({
      filename: 'screen/booking/booking-with-coach.html',
      template: 'src/screen/booking/booking-with-coach.html',
      favicon: 'src/favicon.ico',
      chunks: ['booking-with-coach'],
    }),
    new HtmlWebpackPlugin({
      filename: 'screen/coach/coach-booking.html',
      template: 'src/screen/coach/coach-booking.html',
      favicon: 'src/favicon.ico',
      chunks: ['coach-booking'],
    }),
    new HtmlWebpackPlugin({
      filename: 'screen/coach/coach-check-in.html',
      template: 'src/screen/coach/coach-check-in.html',
      favicon: 'src/favicon.ico',
      chunks: ['coach-check-in'],
    }),
    new HtmlWebpackPlugin({
      filename: 'screen/coach/coach-review.html',
      template: 'src/screen/coach/coach-review.html',
      favicon: 'src/favicon.ico',
      chunks: ['coach-review'],
    }),
    new HtmlWebpackPlugin({
      filename: 'screen/login/login.html',
      template: 'src/screen/login/login.html',
      favicon: 'src/favicon.ico',
      chunks: ['login'],
    }),
    new HtmlWebpackPlugin({
      filename: 'screen/login/register.html',
      template: 'src/screen/login/register.html',
      favicon: 'src/favicon.ico',
      chunks: ['register'],
    }),
    new HtmlWebpackPlugin({
      filename: 'screen/login/updateprofile.html',
      template: 'src/screen/login/updateprofile.html',
      favicon: 'src/favicon.ico',
      chunks: ['updateprofile'],
    }),
    new HtmlWebpackPlugin({
      filename: 'screen/payment/payment.html',
      template: 'src/screen/payment/payment.html',
      favicon: 'src/favicon.ico',
      chunks: ['payment'],
    }),
    new HtmlWebpackPlugin({
      filename: 'screen/payment/payment-history.html',
      template: 'src/screen/payment/payment-history.html',
      favicon: 'src/favicon.ico',
      chunks: ['payment-history'],
    }),
    new HtmlWebpackPlugin({
      filename: 'screen/proclass/proclass.html',
      template: 'src/screen/proclass/proclass.html',
      favicon: 'src/favicon.ico',
      chunks: ['proclass'],
    }),
    new HtmlWebpackPlugin({
      filename: 'screen/propack/propack.html',
      template: 'src/screen/propack/propack.html',
      favicon: 'src/favicon.ico',
      chunks: ['propack'],
    }),
    new HtmlWebpackPlugin({
      filename: 'screen/topup/topup.html',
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
