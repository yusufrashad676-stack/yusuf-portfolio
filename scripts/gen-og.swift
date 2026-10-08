import AppKit
import Foundation

let WIDE: CGFloat = 1200
let HIGH: CGFloat = 630

func color(_ hex: UInt32) -> NSColor {
    let r = CGFloat((hex >> 16) & 0xFF) / 255.0
    let g = CGFloat((hex >> 8) & 0xFF) / 255.0
    let b = CGFloat(hex & 0xFF) / 255.0
    return NSColor(calibratedRed: r, green: g, blue: b, alpha: 1)
}

let bgColor = color(0xF8F7F4)
let textColor = color(0x1A1A1A)
let mutedColor = color(0x555555)
let accentColor = color(0xC8A96A)

let image = NSImage(size: NSSize(width: WIDE, height: HIGH))
image.lockFocus()

NSGraphicsContext.current?.imageInterpolation = .high
bgColor.setFill()
NSBezierPath(rect: NSRect(x: 0, y: 0, width: WIDE, height: HIGH)).fill()

// Subtle dot grid
let dotColor = NSColor(calibratedRed: 200/255, green: 169/255, blue: 106/255, alpha: 0.06)
dotColor.setFill()
let spacing: CGFloat = 28
let startY: CGFloat = 170
var y = startY
while y < HIGH - 60 {
    var x: CGFloat = 40
    while x < WIDE - 40 {
        let dot = NSBezierPath(ovalIn: NSRect(x: x, y: y, width: 2, height: 2))
        dot.fill()
        x += spacing
    }
    y += spacing
}

func draw(_ str: String, font: NSFont, color: NSColor, x: CGFloat, y: CGFloat, kern: CGFloat = 0) -> CGFloat {
    let attributed = NSAttributedString(string: str, attributes: [
        .font: font,
        .foregroundColor: color,
        .kern: kern,
    ])
    let size = attributed.size()
    let point = NSPoint(x: x, y: y - size.height)
    attributed.draw(at: point)
    return size.width
}

// Name
let nameFont = NSFont(name: "HelveticaNeue-Light", size: 118) ?? NSFont.systemFont(ofSize: 118, weight: .thin)
let nameWidth = draw("Yusuf", font: nameFont, color: textColor, x: 0, y: 0, kern: 2)
let nameX = (WIDE - nameWidth) / 2
let nameY: CGFloat = 362
draw("Yusuf", font: nameFont, color: textColor, x: nameX, y: nameY, kern: 2)

// Accent rule under name
let ruleY = nameY - 58
let ruleWidth: CGFloat = 96
accentColor.setFill()
NSBezierPath(rect: NSRect(x: (WIDE - ruleWidth) / 2, y: ruleY, width: ruleWidth, height: 2)).fill()

// Tagline
let taglineFont = NSFont(name: "HelveticaNeue", size: 40) ?? NSFont.systemFont(ofSize: 40, weight: .regular)
let tagline = "I understand the problem first, then build the right system."
let taglineWidth = draw(tagline, font: taglineFont, color: mutedColor, x: 0, y: 0)
let taglineX = (WIDE - taglineWidth) / 2
let taglineY = ruleY - 74
draw(tagline, font: taglineFont, color: mutedColor, x: taglineX, y: taglineY)

// Footer
let footerFont = NSFont(name: "HelveticaNeue-Medium", size: 26) ?? NSFont.systemFont(ofSize: 26, weight: .medium)
let footer = "SOFTWARE ENGINEER"
let footerWidth = draw(footer, font: footerFont, color: mutedColor, x: 0, y: 0, kern: 6)
let footerX = (WIDE - footerWidth) / 2
let footerY: CGFloat = 84
draw(footer, font: footerFont, color: mutedColor, x: footerX, y: footerY, kern: 6)

image.unlockFocus()

guard let tiff = image.tiffRepresentation,
      let rep = NSBitmapImageRep(data: tiff),
      let png = rep.representation(using: .png, properties: [:]) else {
    print("ERROR: could not encode PNG")
    exit(1)
}

let url = URL(fileURLWithPath: CommandLine.arguments.count > 1 ? CommandLine.arguments[1] : "og.png")
try? png.write(to: url)
print("Wrote \(url.path) (\(png.count) bytes)")