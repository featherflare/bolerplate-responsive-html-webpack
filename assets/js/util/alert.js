export default class Alert {
  constructor() {
    this.head = document.querySelector('head')
    this.body = document.querySelector('body')
    this.styleSheet = document.createElement('style')
    this.alertBG = document.createElement('div')
    this.alertBox = document.createElement('div')
    this.alertHeader = document.createElement('div')
    this.alertDivider = document.createElement('div')
    this.alertDesc = document.createElement('div')
    this.alertBtnContainer = document.createElement('div')
    this.alertBtn1 = document.createElement('div')
    this.alertBtn2 = document.createElement('div')

    this.alertBG.classList.add('alert-bg')
    this.alertBox.classList.add('alert-box')
    this.alertHeader.classList.add('alert-header')
    this.alertDivider.classList.add('alert-divider')
    this.alertDesc.classList.add('alert-desc')
    this.alertBtnContainer.classList.add('alert-btn-container')
    this.alertBtn1.classList.add('alert-btn')
    this.alertBtn2.classList.add('alert-btn')
    this.alertBtn2.classList.add('primary')

    this.alertBox.appendChild(this.alertHeader)
    this.alertBox.appendChild(this.alertDivider)
    this.alertBox.appendChild(this.alertDesc)
    this.alertBtnContainer.appendChild(this.alertBtn1)
    this.alertBox.appendChild(this.alertBtnContainer)
    this.alertBG.appendChild(this.alertBox)

    this.alertCloseFN = () => {}

    this.alertBtn1.addEventListener('click', () => {
      this.alertCloseFN()
      this.body.removeChild(this.alertBG)
    })

    this.styles = `
        .alert-bg {
            position: fixed;
            top: 0;
            width: 100dvw;
            height: 100dvh;
            z-index: 999;
            background-color: #000000b7;
            @media (max-aspect-ratio: 1/1.7) {
              width: 100dvw;
              margin: 0;
            }

            @media (min-aspect-ratio: 1/1.7) {
              width: calc(100dvh * 1 / 1.7);
              margin: 0 auto;
            }
        }

        .alert-bg .alert-box {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: calc(88 * var(--perwidth));
            background-color: #fff;
            border-radius: calc(4 * var(--perwidth));
            text-align: center;
            font-family: 'Prompt', sans-serif;
            font-weight: 600;
            font-style: normal;
            font-size: calc(5.5 * var(--perwidth));
            line-height: 1.5;
            padding: calc(6 * var(--perwidth)) 0 calc(4 * var(--perwidth)) 0;
            display: flex;
            flex-direction: column;
            gap: calc(4 * var(--perwidth));
            align-items: center;
        }
        
        .alert-bg .alert-box .alert-header{
        }
        
        .alert-bg .alert-box .alert-divider{
            width: 100%;
            height: calc(0.25 * var(--perwidth));
            background-color: #dddddd;
        }
        
        .alert-bg .alert-box .alert-desc{
            font-weight: 300;
            font-size: calc(4.5 * var(--perwidth));
        }
        
        .alert-bg .alert-box .alert-btn-container{
            width: 100%;
            display: flex;
            justify-content: center;
            gap: calc(4 * var(--perwidth));
        }
        
        .alert-bg .alert-box  .alert-btn-container .alert-btn{
            font-size: calc(4.5 * var(--perwidth));
            border-radius: calc(10 * var(--perwidth));
            display: flex;
            padding: calc(3 * var(--perwidth)) calc(8 * var(--perwidth));
            justify-content: center;
            align-items: center;
            white-space: nowrap;
            background-color: #c7c7c7;
            color: #fff;
            width: 25%;
        }
        
        .alert-bg .alert-box  .alert-btn-container .alert-btn.primary{
            background-color: #10183f;
        }
    `
    this.styleSheet.innerText = this.styles
    this.head.appendChild(this.styleSheet)
    this.body.appendChild(this.alertBG)
  }

  setError({ header, desc, closeFunction }) {
    this.alertHeader.innerHTML = header
    this.alertDesc.innerHTML = desc
    this.alertBtn1.innerHTML = 'Close'
    if (closeFunction) this.alertCloseFN = closeFunction
    // this.alertBtn2.innerHTML = 'Error Topic'

    // this.alertBtnContainer.appendChild(this.alertBtn2)
  }
}
