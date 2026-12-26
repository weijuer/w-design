export interface IconDefinition {
  viewBox: string
  body: string
}

export const iconMap: Record<string, IconDefinition> = {
  'arrow-down': {
    viewBox: '0 0 1024 1024',
    body: '<?xml version="1.0" standalone="no"?><!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><path d="M502.272 724.48c-7.7824-1.8432-14.848-5.7344-20.48-11.3664l-342.016-341.9136c-16.6912-16.6912-16.6912-43.7248 0-60.3136 16.6912-16.6912 43.7248-16.6912 60.3136 0L512 622.6944l311.808-311.808c16.6912-16.6912 43.7248-16.6912 60.3136 0s16.6912 43.7248 0 60.3136L542.3104 713.1136c-10.8544 10.8544-26.112 14.6432-40.0384 11.3664z" p-id="1446"></path>',
  },
  'arrow-left': {
    viewBox: '0 0 1024 1024',
    body: '<?xml version="1.0" standalone="no"?><!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><path d="M299.52 521.728c-3.2768-13.9264 0.512-29.184 11.3664-40.0384l341.9136-341.9136c16.6912-16.6912 43.7248-16.6912 60.3136 0s16.6912 43.7248 0 60.3136L401.3056 512l311.9104 311.9104c16.6912 16.6912 16.6912 43.7248 0 60.3136s-43.7248 16.6912-60.3136 0l-342.016-341.9136c-5.632-5.632-9.6256-12.8-11.3664-20.5824z"></path>',
  },
  'arrow-right': {
    viewBox: '0 0 1024 1024',
    body: '<?xml version="1.0" standalone="no"?><!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><path d="M724.48 521.728c-1.8432 7.7824-5.7344 14.848-11.3664 20.48l-341.9136 342.016c-16.6912 16.6912-43.7248 16.6912-60.3136 0s-16.6912-43.7248 0-60.3136L622.6944 512 310.8864 200.0896c-16.6912-16.6912-16.6912-43.7248 0-60.3136 16.6912-16.6912 43.7248-16.6912 60.3136 0l341.9136 341.9136c10.8544 10.8544 14.6432 26.112 11.3664 40.0384z"></path>',
  },
  'arrow-up': {
    viewBox: '0 0 1024 1024',
    body: '<?xml version="1.0" standalone="no"?><!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><path d="M521.728 299.52c7.7824 1.8432 14.848 5.7344 20.48 11.3664l341.9136 341.9136c16.6912 16.6912 16.6912 43.7248 0 60.3136s-43.7248 16.6912-60.3136 0L512 401.3056 200.192 713.1136c-16.6912 16.6912-43.7248 16.6912-60.3136 0-16.6912-16.6912-16.6912-43.7248 0-60.3136l341.9136-341.9136c10.752-10.8544 26.0096-14.6432 39.936-11.3664z"></path>',
  },
  'check-outlined': {
    viewBox: '0 0 1024 1024',
    body: '<?xml version="1.0" standalone="no"?><!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><path d="M883.2 328.533333 883.2 328.533333l-426.666667 426.666667 0 0C450.133333 763.733333 439.466667 768 426.666667 768s-23.466667-4.266667-29.866667-12.8l0 0-256-256 0 0C132.266667 492.8 128 482.133333 128 469.333333c0-23.466667 19.2-42.666667 42.666667-42.666667 12.8 0 23.466667 4.266667 29.866667 12.8l0 0L426.666667 665.6l396.8-396.8 0 0c8.533333-8.533333 19.2-12.8 29.866667-12.8 23.466667 0 42.666667 19.2 42.666667 42.666667C896 311.466667 891.733333 322.133333 883.2 328.533333z" p-id="1676"></path>',
  },
  'close-outlined': {
    viewBox: '0 0 1024 1024',
    body: '<?xml version="1.0" standalone="no"?><!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><path d="M511 465.95l198.476-196.68c12.554-12.44 32.814-12.348 45.254 0.206 12.44 12.554 12.348 32.814-0.206 45.254L556.462 511l198.062 196.27c12.554 12.44 12.646 32.7 0.206 45.254-12.44 12.554-32.7 12.646-45.254 0.206l-198.476-196.68-198.476 196.68c-12.554 12.44-32.814 12.348-45.254-0.206-12.44-12.554-12.348-32.814 0.206-45.254l198.062-196.27-198.062-196.27c-12.554-12.44-12.646-32.7-0.206-45.254 12.44-12.554 32.7-12.646 45.254-0.206l198.476 196.68z"></path>',
  },
  'delete-filled': {
    viewBox: '0 0 1024 1024',
    body: '<?xml version="1.0" standalone="no"?><!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><path d="M512 170.666667c-188.544 0-341.333333 152.832-341.333333 341.333333s152.789333 341.333333 341.333333 341.333333 341.333333-152.832 341.333333-341.333333-152.789333-341.333333-341.333333-341.333333zM670.165333 609.834667c16.682667 16.682667 16.682667 43.648 0 60.330667-8.32 8.32-19.242667 12.501333-30.165333 12.501333s-21.845333-4.181333-30.165333-12.501333l-97.834667-97.834667-97.834667 97.834667c-8.32 8.32-19.242667 12.501333-30.165333 12.501333s-21.845333-4.181333-30.165333-12.501333c-16.682667-16.682667-16.682667-43.648 0-60.330667l97.834667-97.834667-97.834667-97.834667c-16.682667-16.682667-16.682667-43.648 0-60.330667s43.648-16.682667 60.330667 0l97.834667 97.834667 97.834667-97.834667c16.682667-16.682667 43.648-16.682667 60.330667 0s16.682667 43.648 0 60.330667l-97.834667 97.834667 97.834667 97.834667z" p-id="1083"></path>',
  },
  'delete-outlined': {
    viewBox: '0 0 1024 1024',
    body: '<?xml version="1.0" standalone="no"?><!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><path d="M512 832c-176.448 0-320-143.552-320-320S335.552 192 512 192s320 143.552 320 320-143.552 320-320 320m0-704C300.256 128 128 300.256 128 512s172.256 384 384 384 384-172.256 384-384S723.744 128 512 128" fill="currentColor" p-id="5945"></path><path d="M649.824 361.376a31.968 31.968 0 0 0-45.248 0L505.6 460.352l-98.976-98.976a31.968 31.968 0 1 0-45.248 45.248l98.976 98.976-98.976 98.976a32 32 0 0 0 45.248 45.248l98.976-98.976 98.976 98.976a31.904 31.904 0 0 0 45.248 0 31.968 31.968 0 0 0 0-45.248L550.848 505.6l98.976-98.976a31.968 31.968 0 0 0 0-45.248" fill="currentColor" p-id="5946"></path>',
  },
  error: {
    viewBox: '0 0 1024 1024',
    body: '<?xml version="1.0" standalone="no"?><!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><defs><style type="text/css"></style></defs><path d="M512 720m-48 0a48 48 0 1 0 96 0 48 48 0 1 0-96 0Z" p-id="13833"></path><path d="M480 416v184c0 4.4 3.6 8 8 8h48c4.4 0 8-3.6 8-8V416c0-4.4-3.6-8-8-8h-48c-4.4 0-8 3.6-8 8z" p-id="13834"></path><path d="M955.7 856l-416-720c-6.2-10.7-16.9-16-27.7-16s-21.6 5.3-27.7 16l-416 720C56 877.4 71.4 904 96 904h832c24.6 0 40-26.6 27.7-48z m-783.5-27.9L512 239.9l339.8 588.2H172.2z" p-id="13835"></path>',
  },
  'exclamation-outlined': {
    viewBox: '0 0 1024 1024',
    body: '<?xml version="1.0" standalone="no"?><!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><path d="M512 682.666667c-36.266667 0-64-27.733333-64-64L448 192c0-36.266667 27.733333-64 64-64s64 27.733333 64 64l0 426.666667C576 654.933333 548.266667 682.666667 512 682.666667zM512 768c36.266667 0 64 27.733333 64 64s-27.733333 64-64 64-64-27.733333-64-64S475.733333 768 512 768z" p-id="1535"></path>',
  },
  file: {
    viewBox: '0 0 1024 1024',
    body: '<?xml version="1.0" standalone="no"?><!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><defs><style type="text/css"></style></defs><path d="M792.3712 342.7328L608.256 165.2736c-8.6016-8.2944-20.0704-12.9024-32.1536-12.9024l-289.28-0.6144s-69.0176 4.5056-69.0176 67.584v585.4208s3.072 67.584 69.0176 67.584h450.3552s69.0176-3.1744 69.0176-67.584V374.8864c0-12.0832-5.0176-23.6544-13.824-32.1536zM609.1776 228.2496l120.6272 117.1456h-97.6896s-23.04-1.024-23.04-22.528c0.1024-21.504 0.1024-94.6176 0.1024-94.6176z m151.04 576.4096c0 22.6304-23.04 22.528-23.04 22.528H286.8224c-21.504 0-23.04-22.528-23.04-22.528V219.2384c0-20.992 23.04-22.528 23.04-22.528H563.2v126.0544c0 62.464 69.0176 67.584 69.0176 67.584h128v414.3104z" p-id="10959"></path><path d="M365.3632 477.5936c0 12.4928 10.3424 22.528 23.04 22.528h248.32c12.6976 0 23.04-10.1376 23.04-22.528s-10.3424-22.528-23.04-22.528H388.4032c-12.6976 0-23.04 10.1376-23.04 22.528zM636.7232 568.7296H388.4032c-12.6976 0-23.04 10.1376-23.04 22.528s10.3424 22.528 23.04 22.528h248.32c12.6976 0 23.04-10.1376 23.04-22.528s-10.3424-22.528-23.04-22.528zM636.7232 682.3936H388.4032c-12.6976 0-23.04 10.1376-23.04 22.528s10.3424 22.528 23.04 22.528h248.32c12.6976 0 23.04-10.1376 23.04-22.528s-10.3424-22.528-23.04-22.528z" p-id="10960"></path>',
  },
  github: {
    viewBox: '0 0 1024 1024',
    body: '<?xml version="1.0" standalone="no"?><!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><defs><style type="text/css">@font-face { font-family: feedback-iconfont; src: url("//at.alicdn.com/t/font_1031158_u69w8yhxdu.woff2?t=1630033759944") format("woff2"), url("//at.alicdn.com/t/font_1031158_u69w8yhxdu.woff?t=1630033759944") format("woff"), url("//at.alicdn.com/t/font_1031158_u69w8yhxdu.ttf?t=1630033759944") format("truetype"); }\n</style></defs><path d="M855.557 216.855c35.621-66.153-5.089-152.661-5.089-152.661-91.597 0-157.75 61.064-157.75 61.064-35.621-20.355-152.661-20.355-152.661-20.355s-117.04 0-152.661 20.355c0 0-66.153-61.064-157.75-61.064 0 0-40.71 86.508-5.089 152.661 0 0-81.419 76.331-50.887 239.169 28.691 153.018 162.838 193.371 249.346 193.371 0 0-35.621 30.532-30.532 81.419 0 0-50.887 30.532-101.774 10.177s-76.331-71.242-76.331-71.242-50.887-66.153-101.774-40.71c0 0-15.266 15.266 40.71 40.71 0 0 40.71 61.064 55.976 96.685 15.266 35.621 96.685 66.153 178.105 45.798v117.04s0 10.177-20.355 15.266-20.355 15.266-10.177 15.266H723.25c10.177 0 10.177-10.177-10.177-15.266-20.355-5.089-20.355-15.266-20.355-15.266v-117.04s0.447-61.03 0-81.419c-1.119-51.128-35.621-81.419-35.621-81.419 86.508 0 220.655-40.353 249.346-193.371 30.533-162.837-50.886-239.168-50.886-239.168z" p-id="4696"></path>',
  },
  'info-outlined': {
    viewBox: '0 0 1024 1024',
    body: '<?xml version="1.0" standalone="no"?><!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><path d="M512 256c36.266667 0 64-27.733333 64-64s-27.733333-64-64-64-64 27.733333-64 64S475.733333 256 512 256zM512 341.333333c-36.266667 0-64 27.733333-64 64l0 426.666667c0 36.266667 27.733333 64 64 64s64-27.733333 64-64L576 405.333333C576 369.066667 548.266667 341.333333 512 341.333333z" p-id="1394"></path>',
  },
  loading: {
    viewBox: '0 0 1024 1024',
    body: '<?xml version="1.0" standalone="no"?><!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><defs><style type="text/css"></style></defs><path d="M511.882596 287.998081h-0.361244a31.998984 31.998984 0 0 1-31.659415-31.977309v-0.361244c0-0.104761 0.115598-11.722364 0.115598-63.658399V96.000564a31.998984 31.998984 0 1 1 64.001581 0V192.001129c0 52.586273-0.111986 63.88237-0.119211 64.337537a32.002596 32.002596 0 0 1-31.977309 31.659415zM511.998194 959.99842a31.998984 31.998984 0 0 1-31.998984-31.998984v-96.379871c0-51.610915-0.111986-63.174332-0.115598-63.286318s0-0.242033 0-0.361243a31.998984 31.998984 0 0 1 63.997968-0.314283c0 0.455167 0.11921 11.711527 0.11921 64.034093v96.307622a31.998984 31.998984 0 0 1-32.002596 31.998984zM330.899406 363.021212a31.897836 31.897836 0 0 1-22.866739-9.612699c-0.075861-0.075861-8.207461-8.370021-44.931515-45.094076L195.198137 240.429485a31.998984 31.998984 0 0 1 45.256635-45.253022L308.336112 263.057803c37.182834 37.182834 45.090463 45.253022 45.41197 45.578141A31.998984 31.998984 0 0 1 330.899406 363.021212zM806.137421 838.11473a31.901448 31.901448 0 0 1-22.628318-9.374279L715.624151 760.859111c-36.724054-36.724054-45.018214-44.859267-45.097687-44.93874a31.998984 31.998984 0 0 1 44.77618-45.729864c0.32512 0.317895 8.395308 8.229136 45.578142 45.411969l67.88134 67.88134a31.998984 31.998984 0 0 1-22.624705 54.630914zM224.000113 838.11473a31.901448 31.901448 0 0 0 22.628317-9.374279l67.88134-67.88134c36.724054-36.724054 45.021826-44.859267 45.097688-44.93874a31.998984 31.998984 0 0 0-44.776181-45.729864c-0.32512 0.317895-8.395308 8.229136-45.578142 45.411969l-67.88134 67.884953a31.998984 31.998984 0 0 0 22.628318 54.627301zM255.948523 544.058589h-0.361244c-0.104761 0-11.722364-0.115598-63.658399-0.115598H95.942765a31.998984 31.998984 0 1 1 0-64.00158h95.996952c52.586273 0 63.88237 0.111986 64.337538 0.11921a31.998984 31.998984 0 0 1 31.659414 31.97731v0.361244a32.002596 32.002596 0 0 1-31.988146 31.659414zM767.939492 544.058589a32.002596 32.002596 0 0 1-31.995372-31.666639v-0.361244a31.998984 31.998984 0 0 1 31.659415-31.970085c0.455167 0 11.754876-0.11921 64.34115-0.11921h96.000564a31.998984 31.998984 0 0 1 0 64.00158H831.944685c-51.936034 0-63.553638 0.111986-63.665624 0.115598h-0.335957zM692.999446 363.0176a31.998984 31.998984 0 0 1-22.863126-54.381656c0.317895-0.32512 8.229136-8.395308 45.41197-45.578141l67.88134-67.884953A31.998984 31.998984 0 1 1 828.693489 240.429485l-67.892177 67.88134c-31.020013 31.023625-41.644196 41.759794-44.241539 44.393262l-0.697201 0.722488a31.908673 31.908673 0 0 1-22.863126 9.591025z" fill="currentColor" p-id="7947"></path>',
  },
  minus: {
    viewBox: '0 0 1024 1024',
    body: '<?xml version="1.0" standalone="no"?><!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><path d="M820.9 557H201.7c-24.9 0-45-20.1-45-45s20.1-45 45-45h619.2c24.9 0 45 20.1 45 45s-20.2 45-45 45z" p-id="3236"></path>',
  },
  moon: {
    viewBox: '0 0 1024 1024',
    body: '<?xml version="1.0" standalone="no"?><!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><path d="M524.8 938.666667h-4.266667a439.893333 439.893333 0 0 1-313.173333-134.4 446.293333 446.293333 0 0 1-11.093333-597.333334 432.213333 432.213333 0 0 1 170.666666-116.906666 42.666667 42.666667 0 0 1 45.226667 9.386666 42.666667 42.666667 0 0 1 10.24 42.666667 358.4 358.4 0 0 0 82.773333 375.893333 361.386667 361.386667 0 0 0 376.746667 82.773334 42.666667 42.666667 0 0 1 54.186667 55.04A433.493333 433.493333 0 0 1 836.266667 810.666667a438.613333 438.613333 0 0 1-311.466667 128z" fill="currentColor" p-id="3437"></path>',
  },
  'password-line': {
    viewBox: '0 0 1024 1024',
    body: '<?xml version="1.0" standalone="no"?><!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><path d="M830.165333 436.544l-92.842666-0.064v-134.4c0-51.52-23.936-101.376-67.968-140.842667-41.792-35.605333-98.944-56.021333-156.821334-56.021333-123.050667 0-223.189333 88.32-223.189333 196.885333v134.122667l-86.506667-0.042667c-25.301333 0-46.677333 20.544-46.677333 44.864v114.026667c0 172.288 160.576 312.469333 357.973333 312.469333 93.525333 0 182.848-32.256 251.498667-90.858666 67.648-57.749333 106.453333-138.517333 106.453333-221.610667v-114.026667c0.021333-21.781333-17.621333-40.490667-41.92-44.501333zM347.413333 302.08c0-76.544 74.090667-138.837333 165.141334-138.837333 44.288 0 87.722667 15.36 118.613333 41.685333 21.952 19.690667 48.128 52.544 48.128 97.152v134.378667l-331.861333-0.213334V302.08z m466.645334 292.949333c0 66.069333-31.381333 130.752-86.08 177.450667-58.154667 49.642667-134.101333 76.970667-213.824 76.970667-165.376 0-299.925333-114.133333-299.925334-254.421334v-100.821333h75.136v1.578667h447.978667v-1.578667h76.736v100.821333z" fill="currentColor" p-id="2665"></path>',
  },
  'password-off': {
    viewBox: '0 0 1024 1024',
    body: '<?xml version="1.0" standalone="no"?><!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><path d="M922.4 392c13.1-17.8 9.3-42.8-8.5-55.9-17.3-12.7-41.6-9.5-55 7.3L803.2 416c-73.8 96.2-179.4 151.4-289.6 151.4-110.3 0-215.8-55.2-289.6-151.4l-55.7-72.6c-13.4-17.5-38.5-20.9-56.1-7.4-17.5 13.4-20.9 38.5-7.4 56.1l55.7 72.6c11.5 15 23.8 29.3 36.8 42.9l-72.9 104.1c-12.5 18.2-7.9 43.1 10.3 55.7 18 12.4 42.6 8 55.3-9.8l67.7-96.7c62.7 47.2 137 76.4 215.1 84.5v116c0.8 22.1 19.3 39.4 41.4 38.6 21-0.7 37.9-17.6 38.6-38.6V645.6c78.2-7.9 152.7-36.9 215.6-83.9l67.2 95.9c12.7 18.1 37.6 22.5 55.7 9.8s22.5-37.6 9.8-55.7l-72.2-103.1c13.4-13.9 26-28.5 37.8-43.9l55.7-72.7z" p-id="2239"></path>',
  },
  'password-on': {
    viewBox: '0 0 1024 1024',
    body: '<?xml version="1.0" standalone="no"?><!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><path d="M929.1 508.2v-1c0-8.7-2.9-17.1-8.2-23.9l-55.5-72.4c-88.8-115.7-217.1-182-352-182s-263.2 66.4-352 182.1l-55.5 72.3c-5.3 6.9-8.1 15.3-8.2 23.9v2c0 8.7 2.9 17.1 8.2 23.9l55.5 72.3c88.8 115.7 217.1 182 352 182s263.2-66.4 352-182l55.5-72.4c5.3-6.9 8.2-15.3 8.2-23.9v-0.9zM513.4 365.8c64.5 0.1 116.8 52.4 116.7 117-0.1 64.5-52.4 116.8-117 116.7-64.5-0.1-116.7-52.3-116.7-116.8 0.1-64.6 52.5-116.9 117-116.9z m288.7 191.1c-73.6 95.9-178.8 150.8-288.6 150.8s-215.1-55-288.6-150.8l-37.4-48.8 37.4-48.8c41.2-54.7 96.1-97.7 159.2-124.5-81.8 71.5-90.1 195.8-18.6 277.6s195.8 90.1 277.6 18.6 90.1-195.8 18.6-277.6c-5.8-6.6-12-12.8-18.6-18.6 63 26.8 117.9 69.8 159.1 124.5l37.4 48.8-37.5 48.8z" p-id="1955"></path>',
  },
  plus: {
    viewBox: '0 0 1024 1024',
    body: '<?xml version="1.0" standalone="no"?><!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><path d="M821.9 557H202.7c-24.9 0-45-20.1-45-45s20.1-45 45-45h619.2c24.9 0 45 20.1 45 45s-20.2 45-45 45z" p-id="3093"></path><path d="M557.3 202.4v619.2c0 24.9-20.1 45-45 45s-45-20.1-45-45V202.4c0-24.9 20.1-45 45-45 24.8 0 45 20.2 45 45z" p-id="3094"></path>',
  },
  search: {
    viewBox: '0 0 1024 1024',
    body: '<?xml version="1.0" standalone="no"?><!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><path d="M465.92 803.84a337.92 337.92 0 1 1 238.933333-576 337.92 337.92 0 0 1-238.933333 576z m0-611.84a273.706667 273.706667 0 1 0 193.706667 80A273.493333 273.493333 0 0 0 465.92 192z" fill="currentColor" p-id="9369"></path><path d="M864 896a32.213333 32.213333 0 0 1-22.613333-9.386667L659.626667 704A32 32 0 0 1 704 659.626667l181.76 181.76a31.786667 31.786667 0 0 1 0 45.226666 32.213333 32.213333 0 0 1-21.76 9.386667z" fill="currentColor"></path>',
  },
  sun: {
    viewBox: '0 0 1024 1024',
    body: '<?xml version="1.0" standalone="no"?><!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><path d="M512 256a42.666667 42.666667 0 0 0 42.666667-42.666667V128a42.666667 42.666667 0 0 0-85.333334 0v85.333333a42.666667 42.666667 0 0 0 42.666667 42.666667zM896 469.333333h-85.333333a42.666667 42.666667 0 0 0 0 85.333334h85.333333a42.666667 42.666667 0 0 0 0-85.333334zM256 512a42.666667 42.666667 0 0 0-42.666667-42.666667H128a42.666667 42.666667 0 0 0 0 85.333334h85.333333a42.666667 42.666667 0 0 0 42.666667-42.666667zM265.386667 213.333333a42.666667 42.666667 0 0 0-59.306667 62.72l61.44 59.306667a42.666667 42.666667 0 0 0 31.146667 11.946667 42.666667 42.666667 0 0 0 30.72-13.226667 42.666667 42.666667 0 0 0 0-60.16zM725.333333 347.306667a42.666667 42.666667 0 0 0 29.44-11.946667l61.44-59.306667A42.666667 42.666667 0 0 0 758.613333 213.333333l-61.44 60.586667a42.666667 42.666667 0 0 0 0 60.16 42.666667 42.666667 0 0 0 28.16 13.226667zM512 768a42.666667 42.666667 0 0 0-42.666667 42.666667v85.333333a42.666667 42.666667 0 0 0 85.333334 0v-85.333333a42.666667 42.666667 0 0 0-42.666667-42.666667zM756.48 688.64a42.666667 42.666667 0 0 0-59.306667 61.44L758.613333 810.666667a42.666667 42.666667 0 0 0 29.44 11.946666 42.666667 42.666667 0 0 0 30.72-12.8 42.666667 42.666667 0 0 0 0-60.586666zM267.52 688.64l-61.44 59.306667a42.666667 42.666667 0 0 0 0 60.586666 42.666667 42.666667 0 0 0 30.72 12.8 42.666667 42.666667 0 0 0 28.586667-10.666666l61.44-59.306667a42.666667 42.666667 0 0 0-59.306667-61.44zM512 341.333333a170.666667 170.666667 0 1 0 170.666667 170.666667 170.666667 170.666667 0 0 0-170.666667-170.666667z" fill="currentColor" p-id="6360"></path>',
  },
  trash: {
    viewBox: '0 0 1024 1024',
    body: '<?xml version="1.0" standalone="no"?><!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><path d="M893.7 256H683.3v-49.5c0-43.2-35.1-78.3-78.3-78.3H418.8c-43.2 0-78.3 35.1-78.3 78.3V256H133.4c-19.3 0-35 15.7-35 35s15.7 35 35 35H192v456c0 62.8 50.9 113.7 113.7 113.7H718c62.8 0 113.7-50.9 113.7-113.7V326h61.9c19.3 0 35-15.7 35-35s-15.6-35-34.9-35z m-483.2-49.6c0-4.6 3.7-8.3 8.3-8.3H605c4.6 0 8.3 3.7 8.3 8.3V256H410.5v-49.6zM761.7 782c0 24.1-19.6 43.7-43.7 43.7H305.7c-24.1 0-43.7-19.6-43.7-43.7V326h499.7v456z" p-id="2950"></path><path d="M419.3 757c19.3 0 35-15.7 35-35V430.6c0-19.3-15.7-35-35-35s-35 15.7-35 35V722c0 19.3 15.6 35 35 35zM605.3 757c19.3 0 35-15.7 35-35V430.7c0-19.3-15.7-35-35-35s-35 15.7-35 35V722c0 19.3 15.7 35 35 35z" p-id="2951"></path>',
  },
  upload: {
    viewBox: '0 0 1024 1024',
    body: '<?xml version="1.0" standalone="no"?><!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><path d="M484.6 138.9c0.3-0.2 0.5-0.4 0.8-0.7 0.3-0.2 0.5-0.5 0.8-0.7 0.3-0.3 0.7-0.5 1-0.8 0.2-0.2 0.4-0.3 0.6-0.5 0.4-0.3 0.7-0.5 1.1-0.8 0.2-0.1 0.4-0.3 0.6-0.4 0.4-0.3 0.8-0.5 1.2-0.7 0.2-0.1 0.4-0.2 0.6-0.4 0.4-0.2 0.8-0.5 1.2-0.7 0.2-0.1 0.4-0.2 0.6-0.4 0.4-0.2 0.7-0.4 1.1-0.6 0.2-0.1 0.5-0.3 0.7-0.4 0.3-0.2 0.7-0.3 1-0.5 0.3-0.1 0.6-0.3 0.9-0.4 0.3-0.1 0.6-0.2 0.9-0.4 0.3-0.1 0.7-0.3 1-0.4 0.3-0.1 0.5-0.2 0.8-0.3 0.4-0.1 0.8-0.3 1.2-0.4 0.2-0.1 0.5-0.1 0.7-0.2 0.4-0.1 0.8-0.2 1.3-0.3 0.2-0.1 0.5-0.1 0.7-0.2 0.4-0.1 0.9-0.2 1.3-0.3 0.2 0 0.5-0.1 0.7-0.1 0.4-0.1 0.9-0.2 1.3-0.2 0.3 0 0.6-0.1 0.8-0.1 0.4-0.1 0.8-0.1 1.2-0.1 0.4 0 0.7-0.1 1.1-0.1 0.3 0 0.6-0.1 0.9-0.1 1.4-0.1 2.8-0.1 4.2 0 0.3 0 0.6 0 0.9 0.1 0.4 0 0.7 0 1.1 0.1 0.4 0 0.8 0.1 1.2 0.1 0.3 0 0.6 0.1 0.8 0.1 0.4 0.1 0.9 0.1 1.3 0.2 0.2 0 0.5 0.1 0.7 0.1 0.4 0.1 0.9 0.2 1.3 0.3 0.2 0.1 0.5 0.1 0.7 0.2 0.4 0.1 0.8 0.2 1.3 0.3 0.2 0.1 0.5 0.1 0.7 0.2 0.4 0.1 0.8 0.2 1.2 0.4 0.3 0.1 0.6 0.2 0.8 0.3 0.3 0.1 0.7 0.3 1 0.4 0.3 0.1 0.6 0.2 0.9 0.4 0.3 0.1 0.6 0.3 0.9 0.4 0.3 0.2 0.7 0.3 1 0.5 0.3 0.1 0.5 0.2 0.7 0.4 0.4 0.2 0.7 0.4 1.1 0.6 0.2 0.1 0.4 0.2 0.6 0.4 0.4 0.2 0.8 0.4 1.2 0.7 0.2 0.1 0.4 0.2 0.6 0.4 0.4 0.2 0.8 0.5 1.2 0.7 0.2 0.1 0.4 0.3 0.6 0.4 0.4 0.3 0.7 0.5 1.1 0.8 0.2 0.2 0.4 0.3 0.6 0.5 0.3 0.3 0.7 0.5 1 0.8 0.3 0.2 0.5 0.5 0.8 0.7 0.3 0.2 0.5 0.4 0.8 0.7 0.5 0.4 1 0.9 1.4 1.4l0.1 0.1 170 169.6c16.5 16.5 16.5 43.3 0 59.8s-43.3 16.5-59.8 0l-97.5-97.5v355.5c0 23.3-18.9 42.3-42.3 42.3s-42.3-18.9-42.3-42.3V272.3l-97.5 97.5c-16.5 16.5-43.3 16.5-59.8 0-8.3-8.3-12.4-19.1-12.4-29.9 0-10.8 4.1-21.6 12.4-29.9l169.6-169.6 0.1-0.1c0.6-0.5 1.1-0.9 1.6-1.4z" p-id="2807"></path><path d="M129.7 729.5V547.9c0-19.3 15.7-35 35-35s35 15.7 35 35v181.7c0 52.9 42.9 95.7 95.7 95.7h435.1c52.9 0 95.7-42.9 95.7-95.7V547.9c0-19.3 15.7-35 35-35s35 15.7 35 35v181.7c0 91.5-74.2 165.7-165.7 165.7H295.4c-91.5 0-165.7-74.2-165.7-165.8z" p-id="2808"></path>',
  },
  'bar-chart': {
    viewBox: '0 0 24 24',
    body: '<path d="M3 3v18h18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 17V9M13 17V5M8 17v-3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  'trending-up': {
    viewBox: '0 0 24 24',
    body: '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><polyline points="16 7 22 7 22 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  compass: {
    viewBox: '0 0 24 24',
    body: '<circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  },
  fire: {
    viewBox: '0 0 24 24',
    body: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  folder: {
    viewBox: '0 0 24 24',
    body: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  star: {
    viewBox: '0 0 24 24',
    body: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  },
  edit: {
    viewBox: '0 0 24 24',
    body: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  clock: {
    viewBox: '0 0 24 24',
    body: '<circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><polyline points="12 6 12 12 16 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  users: {
    viewBox: '0 0 24 24',
    body: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9" cy="7" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M23 21v-2a4 4 0 0 0-3-3.87" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M16 3.13a4 4 0 0 1 0 7.75" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  },
  message: {
    viewBox: '0 0 24 24',
    body: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  setting: {
    viewBox: '0 0 24 24',
    body: '<circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  user: {
    viewBox: '0 0 24 24',
    body: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="7" r="4" fill="none" stroke="currentColor" stroke-width="2"/>',
  },
  bell: {
    viewBox: '0 0 24 24',
    body: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M13.73 21a2 2 0 0 1-3.46 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  menu: {
    viewBox: '0 0 24 24',
    body: '<line x1="3" y1="6" x2="21" y2="6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><line x1="3" y1="12" x2="21" y2="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><line x1="3" y1="18" x2="21" y2="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  },
  'chevron-left': {
    viewBox: '0 0 24 24',
    body: '<polyline points="15 18 9 12 15 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  refresh: {
    viewBox: '0 0 24 24',
    body: '<polyline points="23 4 23 10 17 10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  close: {
    viewBox: '0 0 24 24',
    body: '<line x1="18" y1="6" x2="6" y2="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><line x1="6" y1="6" x2="18" y2="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  },
  sparkles: {
    viewBox: '0 0 24 24',
    body: '<path d="M12 3l1.912 5.813a2 2 0 0 0 1.275 1.275L21 12l-5.813 1.912a2 2 0 0 0-1.275 1.275L12 21l-1.912-5.813a2 2 0 0 0-1.275-1.275L3 12l5.813-1.912a2 2 0 0 0 1.275-1.275L12 3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  },
  home: {
    viewBox: '0 0 24 24',
    body: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><polyline points="9 22 9 12 15 12 15 22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  appstore: {
    viewBox: '0 0 24 24',
    body: '<rect x="3" y="3" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="14" y="3" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="14" y="14" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/>',
  },
  'chevron-right': {
    viewBox: '0 0 24 24',
    body: '<polyline points="9 18 15 12 9 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  'chevron-up': {
    viewBox: '0 0 24 24',
    body: '<polyline points="18 15 12 9 6 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  'chevron-down': {
    viewBox: '0 0 24 24',
    body: '<polyline points="6 9 12 15 18 9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  'arrow-up-outlined': {
    viewBox: '0 0 24 24',
    body: '<line x1="12" y1="19" x2="12" y2="5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><polyline points="5 12 12 5 19 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  'arrow-down-outlined': {
    viewBox: '0 0 24 24',
    body: '<line x1="12" y1="5" x2="12" y2="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><polyline points="19 12 12 19 5 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  heart: {
    viewBox: '0 0 24 24',
    body: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  'heart-filled': {
    viewBox: '0 0 24 24',
    body: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" fill="currentColor"/>',
  },
  'star-filled': {
    viewBox: '0 0 24 24',
    body: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="currentColor"/>',
  },
  share: {
    viewBox: '0 0 24 24',
    body: '<circle cx="18" cy="5" r="3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="6" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="18" cy="19" r="3" fill="none" stroke="currentColor" stroke-width="2"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49" stroke="currentColor" stroke-width="2"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49" stroke="currentColor" stroke-width="2"/>',
  },
  copy: {
    viewBox: '0 0 24 24',
    body: '<rect x="9" y="9" width="13" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" fill="none" stroke="currentColor" stroke-width="2"/>',
  },
  lock: {
    viewBox: '0 0 24 24',
    body: '<rect x="3" y="11" width="18" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4" fill="none" stroke="currentColor" stroke-width="2"/>',
  },
  unlock: {
    viewBox: '0 0 24 24',
    body: '<rect x="3" y="11" width="18" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1" fill="none" stroke="currentColor" stroke-width="2"/>',
  },
  eye: {
    viewBox: '0 0 24 24',
    body: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="2"/>',
  },
  'eye-off': {
    viewBox: '0 0 24 24',
    body: '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><line x1="1" y1="1" x2="23" y2="23" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  },
  calendar: {
    viewBox: '0 0 24 24',
    body: '<rect x="3" y="4" width="18" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><line x1="16" y1="2" x2="16" y2="6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><line x1="8" y1="2" x2="8" y2="6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><line x1="3" y1="10" x2="21" y2="10" stroke="currentColor" stroke-width="2"/>',
  },
  location: {
    viewBox: '0 0 24 24',
    body: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="10" r="3" fill="none" stroke="currentColor" stroke-width="2"/>',
  },
  camera: {
    viewBox: '0 0 24 24',
    body: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="13" r="4" fill="none" stroke="currentColor" stroke-width="2"/>',
  },
  image: {
    viewBox: '0 0 24 24',
    body: '<rect x="3" y="3" width="18" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="8.5" cy="8.5" r="1.5" fill="currentColor"/><polyline points="21 15 16 10 5 21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  download: {
    viewBox: '0 0 24 24',
    body: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><polyline points="7 10 12 15 17 10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><line x1="12" y1="15" x2="12" y2="3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  },
  filter: {
    viewBox: '0 0 24 24',
    body: '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  cart: {
    viewBox: '0 0 24 24',
    body: '<circle cx="9" cy="21" r="1" fill="currentColor"/><circle cx="20" cy="21" r="1" fill="currentColor"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  wallet: {
    viewBox: '0 0 24 24',
    body: '<path d="M21 12V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 12h5v4h-5a2 2 0 0 1 0-4z" fill="none" stroke="currentColor" stroke-width="2"/>',
  },
  scan: {
    viewBox: '0 0 24 24',
    body: '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><line x1="7" y1="12" x2="17" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  },
  phone: {
    viewBox: '0 0 24 24',
    body: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  mail: {
    viewBox: '0 0 24 24',
    body: '<rect x="2" y="4" width="20" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><polyline points="22 6 12 13 2 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  'shield-check': {
    viewBox: '0 0 24 24',
    body: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><polyline points="9 12 11 14 15 10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  tag: {
    viewBox: '0 0 24 24',
    body: '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><line x1="7" y1="7" x2="7.01" y2="7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  },
  link: {
    viewBox: '0 0 24 24',
    body: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  },
  more: {
    viewBox: '0 0 24 24',
    body: '<circle cx="12" cy="12" r="1.5" fill="currentColor"/><circle cx="19" cy="12" r="1.5" fill="currentColor"/><circle cx="5" cy="12" r="1.5" fill="currentColor"/>',
  },
  play: {
    viewBox: '0 0 24 24',
    body: '<polygon points="5 3 19 12 5 21 5 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  },
  pause: {
    viewBox: '0 0 24 24',
    body: '<rect x="6" y="4" width="4" height="16" fill="none" stroke="currentColor" stroke-width="2"/><rect x="14" y="4" width="4" height="16" fill="none" stroke="currentColor" stroke-width="2"/>',
  },
}
