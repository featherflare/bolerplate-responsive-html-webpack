export default class SnapQRImage {
  constructor({
    qrImg,
    amount,
    expireTime,
    payTo,
    bgColor = '#10183f',
    header = '/assets/images/appicon.svg',
  }) {
    this.scale = 2
    this.width = 478
    this.height = 850

    this.paddingTop = 23
    this.headerIconHeight = 90
    this.spacing1 = 16
    this.text1size = 26
    this.spacing2 = 8
    this.text2size = 16
    this.lineheight2 = 1.5
    this.spacing3 = 20
    this.qrSize = 327
    this.squareWhiteHeight = 602
    this.spacing4 = 8
    this.text3size = 16
    this.text4size = 14
    this.text5size = 36
    this.text6size = 16
    this.text7size = 12
    this.spacing5 = 32
    this.spacing6 = 16
    this.iconSize = 32
    this.spacing7 = 8
    this.rowGap = 50

    this.bgColor = bgColor
    this.header = header
    this.qrImg = qrImg
    this.amount = amount
    this.expireTime = expireTime
    this.payTo = payTo
    this.imagePaths = [
      '/assets/images/footer-bg-2.png',
      header,
      qrImg,
      '/assets/images/mobile.svg',
      '/assets/images/arrowscan.svg',
      '/assets/images/scan.svg',
      '/assets/images/arrowscan.svg',
      '/assets/images/qrimg.svg',
    ]

    this.loadedImages = []
    this.loadedCount = 0

    this.body = document.querySelector('body')
    this.canvas = document.createElement('canvas')
    this.canvas.setAttribute('id', 'myQRImg')
    this.canvas.setAttribute('width', this.width * this.scale)
    this.canvas.setAttribute('height', this.height * this.scale)
    this.canvas.style.width = this.width + 'px'
    this.canvas.style.height = this.height + 'px'

    this.ctx = this.canvas.getContext('2d')
    this.ctx.scale(this.scale, this.scale)

    this.ctx.fillStyle = this.bgColor
    this.ctx.fillRect(0, 0, this.width, this.height)
    this.ctx.fillStyle = 'white'
    this.ctx.textAlign = 'center'
    this.ctx.font = `400 ${this.text1size}px Prompt, sans-serif`
    this.ctx.fillText(
      'สแกนเพื่อจ่ายเงิน',
      this.width / 2,
      this.paddingTop + this.headerIconHeight + this.spacing1 + this.text1size
    )
    this.ctx.font = `400 ${this.text2size}px Prompt, sans-serif`
    this.ctx.fillText(
      'QR นี้ใช้สำหรับจ่ายเงินไปยังหมายเลขบัญชีผู้รับเงิน',
      this.width / 2,
      this.paddingTop +
        this.headerIconHeight +
        this.spacing1 +
        this.text1size +
        this.spacing2 +
        this.text2size * this.lineheight2
    )
    this.ctx.fillText(
      'โดยสแกนผ่านเเอพที่รองรับเท่านั้น',
      this.width / 2,
      this.paddingTop +
        this.headerIconHeight +
        this.spacing1 +
        this.text1size +
        this.spacing2 +
        this.text2size * this.lineheight2 * 2
    )
    this.ctx.fillRect(
      0,
      this.paddingTop +
        this.headerIconHeight +
        this.spacing1 +
        this.text1size +
        this.spacing2 +
        this.text2size * this.lineheight2 * 2 +
        this.spacing3,
      this.width,
      this.squareWhiteHeight
    )
    this.loadImages()

    this.body.appendChild(this.canvas)
  }

  loadImages() {
    this.imagePaths.forEach((src, index) => {
      const img = new Image()
      img.crossOrigin = 'anonymous'
      img.onload = () => {
        this.loadedImages[index] = img
        this.loadedCount++
        if (this.loadedCount === this.imagePaths.length) {
          this.drawAllImages()
        }
      }
      img.src = src
    })
  }

  drawAllImages() {
    let x = 0

    this.loadedImages.forEach((img, i) => {
      const fixedHeight = 92
      const ratio = img.width / img.height
      const calculatedWidth = fixedHeight * ratio
      if (i == 0) {
        const targetWidth = 327
        const targetHeight = 250
        const boxRatio = targetWidth / targetHeight
        let sWidth, sHeight, sx, sy
        sWidth = img.width
        sHeight = sWidth / boxRatio
        sx = 0
        sy = 0

        this.ctx.drawImage(
          img,
          sx,
          sy,
          sWidth,
          sHeight,
          151,
          this.paddingTop +
            this.headerIconHeight +
            this.spacing1 +
            this.text1size +
            this.spacing2 +
            this.text2size * this.lineheight2 * 2 +
            this.spacing3 +
            this.qrSize +
            24,
          targetWidth,
          targetHeight
        )
      } else if (i == 1) {
        x = (this.width - calculatedWidth) / 2
        this.ctx.drawImage(
          img,
          x,
          this.paddingTop,
          calculatedWidth,
          fixedHeight
        )
      } else if (i == 2) {
        const zoom = 1.3
        let sx, sy, sWidth, sHeight
        sWidth = img.width / zoom
        sHeight = sWidth / 1
        sx = (img.width - sWidth) / 2
        sy = (img.height - sHeight) / 2
        this.ctx.drawImage(
          img,
          sx,
          sy,
          sWidth,
          sHeight,
          (this.width - this.qrSize) / 2,
          this.paddingTop +
            this.headerIconHeight +
            this.spacing1 +
            this.text1size +
            this.spacing2 +
            this.text2size * this.lineheight2 * 2 +
            this.spacing3,
          this.qrSize,
          this.qrSize
        )

        const boxWidth = 343
        const boxHeight = 94
        const radius = 16

        const squareX = (this.width - boxWidth) / 2
        this.drawRoundedRect(
          squareX,
          this.paddingTop +
            this.headerIconHeight +
            this.spacing1 +
            this.text1size +
            this.spacing2 +
            this.text2size * this.lineheight2 * 2 +
            this.spacing3 +
            this.qrSize +
            this.spacing4 +
            this.text3size * this.lineheight2 +
            this.text5size * this.lineheight2 +
            this.text6size * 2 +
            this.spacing5,
          boxWidth,
          boxHeight,
          radius
        )
      } else if (i == 4 || i == 6) {
        if (i == 4) {
          x = this.width / 2 - this.iconSize / 6 / 2 - this.rowGap
        } else if (i == 6) {
          x = this.width / 2 - this.iconSize / 6 / 2 + this.rowGap
        }
        this.ctx.drawImage(
          img,
          x,
          this.paddingTop +
            this.headerIconHeight +
            this.spacing1 +
            this.text1size +
            this.spacing2 +
            this.text2size * this.lineheight2 * 2 +
            this.spacing3 +
            this.qrSize +
            this.spacing4 +
            this.text3size * this.lineheight2 +
            this.text5size * this.lineheight2 +
            this.text6size * 2 +
            this.spacing5 +
            this.spacing6,
          this.iconSize / 6,
          this.iconSize
        )
      } else {
        let text1, text2
        this.ctx.fillStyle = '#333333'
        this.ctx.textAlign = 'center'
        this.ctx.font = `400 ${this.text7size}px Prompt, sans-serif`
        text1 = 'เลือก'
        text2 = 'แสกนจ่าย'
        x = this.width / 2 - this.iconSize / 2
        if (i == 3) {
          x = this.width / 2 - this.iconSize / 2 - this.rowGap * 2
          text1 = 'เปิดเเอพ'
          text2 = 'ธนาคาร'
        } else if (i == 7) {
          x = this.width / 2 - this.iconSize / 2 + this.rowGap * 2
          text1 = 'เลือกรูป'
          text2 = 'QR code'
        }
        this.ctx.drawImage(
          img,
          x,
          this.paddingTop +
            this.headerIconHeight +
            this.spacing1 +
            this.text1size +
            this.spacing2 +
            this.text2size * this.lineheight2 * 2 +
            this.spacing3 +
            this.qrSize +
            this.spacing4 +
            this.text3size * this.lineheight2 +
            this.text5size * this.lineheight2 +
            this.text6size * 2 +
            this.spacing5 +
            this.spacing6,
          this.iconSize,
          this.iconSize
        )
        this.ctx.fillText(
          text1,
          x + this.iconSize / 2,
          this.paddingTop +
            this.headerIconHeight +
            this.spacing1 +
            this.text1size +
            this.spacing2 +
            this.text2size * this.lineheight2 * 2 +
            this.spacing3 +
            this.qrSize +
            this.spacing4 +
            this.text3size * this.lineheight2 +
            this.text5size * this.lineheight2 +
            this.text6size * 2 +
            this.spacing5 +
            this.spacing6 +
            this.iconSize +
            this.spacing7 +
            this.spacing7
        )
        this.ctx.fillText(
          text2,
          x + this.iconSize / 2,
          this.paddingTop +
            this.headerIconHeight +
            this.spacing1 +
            this.text1size +
            this.spacing2 +
            this.text2size * this.lineheight2 * 2 +
            this.spacing3 +
            this.qrSize +
            this.spacing4 +
            this.text3size * this.lineheight2 +
            this.text5size * this.lineheight2 +
            this.text6size * 2 +
            this.spacing5 +
            this.spacing6 +
            this.iconSize +
            this.spacing7 +
            this.text7size +
            this.spacing7
        )
      }
    })
    this.drawText()
  }

  downloadCanvas() {
    this.body.removeChild(this.canvas)
    const link = document.createElement('a')
    link.href = this.canvas.toDataURL('image/png')
    link.download = 'my-canvas.png'
    link.click()
  }

  drawText() {
    this.ctx.fillStyle = '#333333'
    this.ctx.textAlign = 'center'
    this.ctx.font = `600 ${this.text3size}px Prompt, sans-serif`
    this.ctx.fillText(
      this.payTo,
      this.width / 2,
      this.paddingTop +
        this.headerIconHeight +
        this.spacing1 +
        this.text1size +
        this.spacing2 +
        this.text2size * this.lineheight2 * 2 +
        this.spacing3 +
        this.qrSize +
        this.spacing4
    )
    this.ctx.font = `400 ${this.text4size}px Prompt, sans-serif`
    this.ctx.fillText(
      'ชำระเงินเข้า Wallet',
      this.width / 2,
      this.paddingTop +
        this.headerIconHeight +
        this.spacing1 +
        this.text1size +
        this.spacing2 +
        this.text2size * this.lineheight2 * 2 +
        this.spacing3 +
        this.qrSize +
        this.spacing4 +
        this.text3size * this.lineheight2
    )
    this.ctx.font = `700 ${this.text5size}px Prompt, sans-serif`
    this.ctx.fillText(
      this.amount,
      this.width / 2,
      this.paddingTop +
        this.headerIconHeight +
        this.spacing1 +
        this.text1size +
        this.spacing2 +
        this.text2size * this.lineheight2 * 2 +
        this.spacing3 +
        this.qrSize +
        this.spacing4 +
        this.text3size * this.lineheight2 +
        this.text5size * this.lineheight2
    )
    this.ctx.font = `600 ${this.text6size}px Prompt, sans-serif`
    this.ctx.fillText(
      this.expireTime,
      this.width / 2,
      this.paddingTop +
        this.headerIconHeight +
        this.spacing1 +
        this.text1size +
        this.spacing2 +
        this.text2size * this.lineheight2 * 2 +
        this.spacing3 +
        this.qrSize +
        this.spacing4 +
        this.text3size * this.lineheight2 +
        this.text5size * this.lineheight2 +
        this.text6size * 2
    )

    this.downloadCanvas()
  }

  drawRoundedRect(x, y, width, height, radius) {
    this.ctx.fillStyle = '#f3f3f3'
    this.ctx.strokeStyle = '#dddddd'
    this.ctx.lineWidth = 1
    this.ctx.beginPath()
    this.ctx.moveTo(x + radius, y)
    this.ctx.lineTo(x + width - radius, y)
    this.ctx.quadraticCurveTo(x + width, y, x + width, y + radius)
    this.ctx.lineTo(x + width, y + height - radius)
    this.ctx.quadraticCurveTo(
      x + width,
      y + height,
      x + width - radius,
      y + height
    )
    this.ctx.lineTo(x + radius, y + height)
    this.ctx.quadraticCurveTo(x, y + height, x, y + height - radius)
    this.ctx.lineTo(x, y + radius)
    this.ctx.quadraticCurveTo(x, y, x + radius, y)
    this.ctx.closePath()
    this.ctx.fill()
    this.ctx.stroke()
  }
}
