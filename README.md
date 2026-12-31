# 2027 US Flooring Cost & 25-Year TCO Benchmark (40 US Metros)

Open-source JSON dataset and zero-dependency ESM calculator modeling installed square-foot pricing, installer labor rates across **40 major US metros**, and 25-year Total Cost of Ownership (including tear-out and re-installation cycles) across:

- **Waterproof Mineral-Core Hybrid Hardwood**
- **Luxury Vinyl Plank (LVP 20mil)**
- **Traditional Engineered Hardwood**
- **Solid Site-Finished Oak**
- **AC4 Water-Resistant Laminate**

Full guides, interactive takeoff tools, and regional breakdowns:
- **[Bravewood 2027 Flooring Cost Benchmark](https://bravewood.us/2027-flooring-cost-benchmark/)** · **[40 US Local Markets](https://bravewood.us/markets/)**
- **[FloorShop 2027 Flooring Cost Guides](https://floorshop.com/cost-guides/)** · **[FloorShop Trade Takeoff Calculator](https://floorshop.com/calculator)**

## Usage

```bash
npm test
```

```js
import { calculateFlooringTco } from "./src/index.mjs";

console.log(calculateFlooringTco("seattle-wa", "hybrid-hardwood", { sqft: 1500, years: 25 }));
console.log(calculateFlooringTco("seattle-wa", "lvp", { sqft: 1500, years: 25 }));
```

## License

MIT — free to cite, fork, or embed with attribution to [Bravewood](https://bravewood.us/) and [FloorShop](https://floorshop.com/).
