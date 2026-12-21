"""QR codes for the shop poster, drawn as SVG. No packages needed.

    svg = qr_svg('https://example.com/')

Byte mode with medium error correction (15 % of the code can be dirty or torn),
versions 1 to 10, which holds up to 213 letters. Follows ISO/IEC 18004.
"""

# per version: (data codewords per block, ...) and error correction codewords per block, level M
BLOCKS = {
    1: ([16], 10), 2: ([28], 16), 3: ([44], 26), 4: ([32, 32], 18), 5: ([43, 43], 24),
    6: ([27] * 4, 16), 7: ([31] * 4, 18), 8: ([38, 38, 39, 39], 22),
    9: ([36, 36, 36, 37, 37], 22), 10: ([43, 43, 43, 43, 44], 26),
}
ALIGN = {1: [], 2: [6, 18], 3: [6, 22], 4: [6, 26], 5: [6, 30], 6: [6, 34],
         7: [6, 22, 38], 8: [6, 24, 42], 9: [6, 26, 46], 10: [6, 28, 50]}
LEVEL_M = 0          # the two format bits for level M


def gf_mul(x, y):
    """Multiply in the field the error correction works in, GF(256) with 0x11D."""
    z = 0
    for i in reversed(range(8)):
        z = (z << 1) ^ ((z >> 7) * 0x11D)
        z ^= ((y >> i) & 1) * x
    return z


def rs_divisor(degree):
    result = [0] * (degree - 1) + [1]
    root = 1
    for _ in range(degree):
        for j in range(degree):
            result[j] = gf_mul(result[j], root)
            if j + 1 < degree:
                result[j] ^= result[j + 1]
        root = gf_mul(root, 2)
    return result


def rs_remainder(data, divisor):
    result = [0] * len(divisor)
    for b in data:
        factor = b ^ result.pop(0)
        result.append(0)
        for i, coef in enumerate(divisor):
            result[i] ^= gf_mul(coef, factor)
    return result


def codewords(text):
    """The message as bytes, with error correction added, in the order they are drawn."""
    data = text.encode('utf8')
    for version in range(1, 11):
        sizes, ec = BLOCKS[version]
        capacity = sum(sizes) * 8
        count_bits = 8 if version < 10 else 16
        if 4 + count_bits + len(data) * 8 <= capacity:
            break
    else:
        raise ValueError(f'too long for a QR code here ({len(data)} bytes, at most 213)')

    bits = [0, 1, 0, 0] + [(len(data) >> i) & 1 for i in reversed(range(count_bits))]
    for b in data:
        bits += [(b >> i) & 1 for i in reversed(range(8))]
    bits += [0] * min(4, capacity - len(bits))
    bits += [0] * (-len(bits) % 8)
    stream = [int(''.join(map(str, bits[i:i + 8])), 2) for i in range(0, len(bits), 8)]
    pad = [0xEC, 0x11]
    while len(stream) < sum(sizes):
        stream.append(pad[(len(stream) - len(bits) // 8) % 2])

    divisor = rs_divisor(ec)
    blocks, at = [], 0
    for n in sizes:
        blocks.append(stream[at:at + n])
        at += n
    checks = [rs_remainder(b, divisor) for b in blocks]
    out = [b[i] for i in range(max(sizes)) for b in blocks if i < len(b)]
    out += [c[i] for i in range(ec) for c in checks]
    return version, out


def matrix(text, mask=None):
    """The QR code as rows of True (dark) and False (light). The mask is picked
    by itself unless one is given."""
    version, words = codewords(text)
    size = version * 4 + 17
    dark = [[False] * size for _ in range(size)]
    fixed = [[False] * size for _ in range(size)]

    def put(x, y, on):
        dark[y][x] = on
        fixed[y][x] = True

    for i in range(size):                                      # timing lines
        put(6, i, i % 2 == 0)
        put(i, 6, i % 2 == 0)
    for cx, cy in [(3, 3), (size - 4, 3), (3, size - 4)]:       # the three big squares
        for dy in range(-4, 5):
            for dx in range(-4, 5):
                x, y = cx + dx, cy + dy
                if 0 <= x < size and 0 <= y < size:
                    put(x, y, max(abs(dx), abs(dy)) not in (2, 4))
    spots = ALIGN[version]
    for i, ax in enumerate(spots):                              # the small squares
        for j, ay in enumerate(spots):
            if (i, j) in [(0, 0), (0, len(spots) - 1), (len(spots) - 1, 0)]:
                continue
            for dy in range(-2, 3):
                for dx in range(-2, 3):
                    put(ax + dx, ay + dy, max(abs(dx), abs(dy)) != 1)

    def format_bits(mask):
        data = LEVEL_M << 3 | mask
        rem = data
        for _ in range(10):
            rem = (rem << 1) ^ ((rem >> 9) * 0x537)
        bits = (data << 10 | rem) ^ 0x5412
        bit = lambda i: (bits >> i) & 1 == 1
        for i in range(6):
            put(8, i, bit(i))
        put(8, 7, bit(6))
        put(8, 8, bit(7))
        put(7, 8, bit(8))
        for i in range(9, 15):
            put(14 - i, 8, bit(i))
        for i in range(8):
            put(size - 1 - i, 8, bit(i))
        for i in range(8, 15):
            put(8, size - 15 + i, bit(i))
        put(8, size - 8, True)                                  # always dark

    format_bits(0)                                              # reserves the spots
    if version >= 7:
        rem = version
        for _ in range(12):
            rem = (rem << 1) ^ ((rem >> 11) * 0x1F25)
        bits = version << 12 | rem
        for i in range(18):
            on = (bits >> i) & 1 == 1
            a, b = size - 11 + i % 3, i // 3
            put(a, b, on)
            put(b, a, on)

    i, right = 0, size - 1                                      # the data, in a zigzag from the bottom right
    while right >= 1:
        if right == 6:
            right = 5
        for vert in range(size):
            for j in range(2):
                x = right - j
                upward = (right + 1) & 2 == 0
                y = size - 1 - vert if upward else vert
                if not fixed[y][x] and i < len(words) * 8:
                    dark[y][x] = (words[i >> 3] >> (7 - (i & 7))) & 1 == 1
                    i += 1
        right -= 2

    masks = [
        lambda x, y: (x + y) % 2 == 0, lambda x, y: y % 2 == 0, lambda x, y: x % 3 == 0,
        lambda x, y: (x + y) % 3 == 0, lambda x, y: (x // 3 + y // 2) % 2 == 0,
        lambda x, y: x * y % 2 + x * y % 3 == 0, lambda x, y: (x * y % 2 + x * y % 3) % 2 == 0,
        lambda x, y: ((x + y) % 2 + x * y % 3) % 2 == 0,
    ]

    def masked(m):
        grid = [row[:] for row in dark]
        for y in range(size):
            for x in range(size):
                if not fixed[y][x] and masks[m](x, y):
                    grid[y][x] = not grid[y][x]
        return grid

    def penalty(grid):
        """Lower is easier to scan: no long runs, blocks or look-alikes of the big squares."""
        score = 0
        lines = grid + [list(col) for col in zip(*grid)]
        for line in lines:
            run = 1
            for a, b in zip(line, line[1:]):
                if a == b:
                    run += 1
                else:
                    score += run - 2 if run >= 5 else 0
                    run = 1
            score += run - 2 if run >= 5 else 0
            text = ''.join('1' if v else '0' for v in line)
            score += 40 * (text.count('10111010000') + text.count('00001011101'))
        for y in range(size - 1):
            for x in range(size - 1):
                if grid[y][x] == grid[y][x + 1] == grid[y + 1][x] == grid[y + 1][x + 1]:
                    score += 3
        share = sum(map(sum, grid)) * 100 / size ** 2
        return score + int(abs(share - 50) // 5) * 10

    best = None
    for m in ([mask] if mask is not None else range(8)):
        format_bits(m)
        grid = masked(m)
        p = penalty(grid)
        if best is None or p < best[0]:
            best = (p, m, grid)
    format_bits(best[1])
    final = masked(best[1])
    return final


def qr_svg(text, label='QR code'):
    """An SVG with a quiet border of 4 modules, sized by the page."""
    grid = matrix(text)
    n = len(grid) + 8
    path = ''.join(f'M{x + 4} {y + 4}h1v1h-1z' for y, row in enumerate(grid) for x, on in enumerate(row) if on)
    return (f'<svg class="qr" viewBox="0 0 {n} {n}" role="img" aria-label="{label}" shape-rendering="crispEdges">'
            f'<rect width="{n}" height="{n}" fill="#fff"/><path d="{path}" fill="#000"/></svg>')
