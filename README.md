# Machine 7: Cache Memory Simulation

## Links & Deliverables
* **Live Deployment:** [Cache Simulator](https://cache-memory-simulation-4wsa.vercel.app) 
  * *(Note: Ensure this link is also provided in the "About" or "Website" section of your GitHub repository)*
* **Video Walkthrough:** [Walkthrough Video](https://youtu.be/agqqQTS8gA0)
  * *(Note: Must be 5 to 8 minutes, demonstrating correct system functions and covering all test cases)*

---

## Table of Contents 
1. [System Specifications and Parameters](#1-system-specifications-and-parameters)
2. [How the Simulator Works](#2-how-the-simulator-works)
3. [Test Cases](#3-test-cases)
4. [Results and Deeper Analysis](#4-results-and-deeper-analysis)
5. [Comparative Analysis](#5-comparative-analysis)
6. [Running the Project](#6-running-the-project)
7. [Project Structure](#7-project-structure)
8. [Group Members](#8-group-members)
9. [Repository Checklist](#9-repository-checklist)

---

## 1. System Specifications and Parameters
*As required, here are the full specifications and parameters of the cache simulation system:*

### Performance Metrics Comparison
| Parameter | Specification | Notes |
| :--- | :--- | :--- |
| **Operations Compared** | - 4-way BSA+LRU<br>- 4-way BSA+MRU | Both of these policies run on the same input sequence. |
| **Cache Mapping** | 4-way block-set associative | 4-ways per set<br> - numOfSet = n/4 |
| **Main Memory Size** | Fixed = 1024 blocks | The valid block addresses are 0 to 1023. |
| **Number of cache blocks (n)** | - Configurable<br>- Power of 2<br>- 4 to 512 | Default is 16. And it must be smaller than the main memory. |
| **Block Size** | - Configurable<br>- Power of 2<br>- Minimum of 2 words | The default is 16 words. It is selectable 2 to 64 in the UI |
| **Read Policy** | Non-load-through (as the default) or Load-through | Selectable in the UI. This affects the miss penalty only. |
| **Cache Access Time** | 1ns | Hit time, and the cache-lookup component of a miss. |
| **Main Memory Access Time** | 10 ns per word | Used in the miss penalty formula |
| **Write Policy** | Not modelled | Read-only access traces | 

### Input Validation
The simulator rejects invalid configurations and addresses. In order have valid configurations and addresses, remember the following constraints:
- n must be a power of 2 between 4 and 512.
- The block size must be a power of 2 and at should be at least 2
- The block numbers must be integers from 0 to 1023 only. Any number before or after these sets of numbers are invalid.
- Custom sequences are comma-separated block numbers, validated on parse.

### Input Validation
- Visual Cache State = a Set x Way grid snapshot
- Animation Toggle = Step-by-step playback or final-state view
- Complete memory-access text trace log 
- Total Memory Access Count
- Cache hit count & Cache miss count
- Cache hit rate (%) and Cache miss rate (%)
- Miss penalty, Average Memory Access Time (AMAT) & Total Memory Access Time
- Side-by-side comparison mode for LRU and MRU [Both Set x Way grinds shown together, using the same full-width grid layout as single view)

---

## 2. How the Simulator Works

### 2.1 Address Mapping
Accesses are made at Block Granularity. For a cache with n blocks:
```
- numOfSets = n/4
- set index = blockNumber mod numOfSets
- tag = floor(blockNumber/numOfSets)
```
The hit/miss behavior depends only on n and the access sequence. The block size doesn’t change which accesses hit, for it only changes the miss penalty.

### 2.2 Replacement
Every line stores a lastUsed timestamp, which is the global step counter when the line was last loaded or hit. These step counters don’t repeat, so there are no ties.

	1. Hit = the matching line’s lastUsed is updated.
	2. Miss, set has an invalid/empty way = the block is loaded into the lowest-numbered empty way. No evictions happen.
	3. Miss, set is full = a victim is chosen by policy and replaced.
		- LRU evicts the line with the smallest lastUsed (the least recently used).
		- MRU evicts the line with the largest lastUsed (the most recently used).

### 2.3 Timing Model
Let
```
B = block size in words
t_c = cache access time (1ns)
t_m = memory access time per word (10ns)
```
| Read Policy | Miss Penalty | Meaning |
| :--- | :--- | :--- |
| **Non-load-through** | t_c + (t_m * B) + t_c | The whole block is loaded into the cache first, then the CPU reads it from the cache. |
| **Load-through** | t_c + t_m | The requested word is forwarded to the CPU while the block loads. This is why block size doesn’t matter. |

For the statistics panel, they are computed as follows: 
```
1. Hit rate = hits/total accesses                        
	# share of accesses found in the cache
2. Miss rate = misses/total accesses               
	# share of accesses not found in the cache
3. AMAT = (hit rate * t_c) + (miss rate * miss penalty) 
	# average memory access time per access
4. Total time = (hits * t_c) + (misses * miss penalty) 
	# total memory access time for the whole sequence
```
With the default being a 16-word block, the miss penalty is 162ns (non-load-through) or 11ns (load-through).

---

## 3. Test Cases
*Below is the description and the initial analysis of the three test cases. The detailed analysis can be found in the [next section](#4-results-and-deeper-analysis)*.

### Test Case 1: Sequential Sequence
* **Description:** Access up to 2n cache blocks, and repeat this sequence twice.
*  **Example:**  n = 4 → 0, 1, 2, 3, 4, 5, 6, 7, 0, 1, 2, 3, 4, 5, 6, 7
*  **Configs Used:** All possible Config combinatons
   * Cycle through every configuration combination of cache blocks, block sizes, and read policies. Ran each simulation 10 times.
* **Initial Analysis:** The results have a noticeable pattern the whole way through, the noteworthy changes are: the memory access count, number of cache hit/misses, as well as the total memory access time.

### Test Case 2: Mid-repeat Blocks
* **Description:** Start accessing from block 0 up to n - 1, then repeat a sequence up to 2n - 1 twice. Afterwards, reverse the entire sequence pattern.
*  **Example:**  n = 4 → 0, 1, 2, 3, 0..7, 0..7, 3, 2, 1, 0, 7..0, 7..0
*  **Configs Used:** All possible Config combinatons
   * Cycle through every configuration combination of cache blocks, block sizes, and read policies. Ran each simulation 10 times.
* **Initial Analysis:** Same as test case 1, the values seem to follow a noticeable pattern all throughout the combinations (to be explored more in the Results and Deeper Analysis section).


### Test Case 3: Random Sequence
* **Description:** Generate a random sequence of 64 block accesses where the block indices fall within the 0 to 1023 range.
*  **Configs Used:** All possible Config combinatons
   * Cycle through every configuration combination of cache blocks, block sizes, and read policies. Ran each simulation 10 times.
* **Initial Analysis:** The statistics of the result vary for every combination, but no test has managed to get a hit rate above 10.00%.

---

## 4. Results and Deeper Analysis
*This section discusses the results and analyzes the said results deeper*

### Test Case 1: Sequential
| Statistic | Value Behavior |
| :--- | :--- | 
| **Total Accesses** | Scales per Cache Block count (4n) |
| **Cache Hits** | Scales per Cache Block count (same as the block count for MRU), for LRU it remains at 0 |
| **Cache Misses** | Scales per Cache Block count (3n for MRU), LRU is the same as the total access count |
| **Hit Rate** | Stays consistent throughout Block Count and Sizes (0.00% for LRU, 25.00% for MRU) |
| **Miss Rate** | Stays consistent throughout Block Count and Sizes (100.00% for LRU, 75.00% for MRU) |
| **Miss Penalty** | Scales per Cache Block size |
| **Average Memory Access Time** | Scales per Cache Block size |
| **Total Memory Access Time** | Differs for every combination of block counts + block size |
* **Results:** Hit Rate and Miss Rate are 0.00% and 100.00% respectively for LRU, while for MRU it's 25.00% and 75.00% respectively. Average Memory Access Time on the other hand, differs for every block size, but stays the same throughout all the cache blocks for that block size. The total accesses, number of hits/misses, and total memory access times, however differ depending on the number of cache blocks selected.
* **Deeper Analysis:**
  * **Total Access Scaling:** This mode steps through 0 to 2n-1 and repeats it twice. This causes the total access to scale with n (cache block), more specifically 4n. This is why, for example, using cache block 16 results in 64 total accesses.
  * **Capacity:** n cache blocks are organized into n/4 sets of 4 ways each, each pass (from 0 to 2n-1) maps 2n blocks across n/4 sets. This means that every set receives 8 block accesses per pass.
  * **Rates Stay Fixed, Number of Miss/Hit Scales:** Every pass repeatedly over-subscribes each 4-way set by the same factor (8 accesses per pass), additional passes scale raw hit/miss numbers whilst keeping the hit/miss rate, and the average memory access time the same.
  * **Total Memory Access Time:** Since the average memory access time stays the same for a given policy and miss penalty, total memory access time scales directly with the total access count (4n).
  * **Block Size vs. Cache Blocks:** Varying block sizes change the average memory access time while leaving the cache block count with no effect on it. This shift per-block-size persists throughout all n (cache block) settings.. This shows that block size affects the simulator’s timing calculation directly while n scales total accesses and total time without altering per-access average latency.

### Test Case 2: Mid-Repeat Blocks
| Statistic | Value Behavior |
| :--- | :--- | 
| **Total Accesses** | Scales per Cache Block count (10n) |
| **Cache Hits** | Scales per Cache Block count (same as the block count for LRU), for MRU it is n * 4.25 |
| **Cache Misses** | Scales per Cache Block count (9n for LRU), MRU is n * 5.75 |
| **Hit Rate** | Stays consistent throughout Block Count and Sizes (10.00% for LRU, 42.50% for MRU) |
| **Miss Rate** | Stays consistent throughout Block Count and Sizes (90.00% for LRU, 57.50% for MRU) |
| **Miss Penalty** | Scales per Cache Block size |
| **Average Memory Access Time** | Scales per Cache Block size |
| **Total Memory Access Time** | Differs for every combination of block counts + block size |
* **Results:** Hit Rate and Miss Rate are 10.00% and 90.00% respectively for LRU, while for MRU it’s 42.50% and 57.50%, respectively. Just like test case 1, total accesses, number of hits/misses, and total memory access times differ depending on the number of cache blocks selected, while Average Memory Access Time differs for every block size (no matter the cache block count).
* **Deeper Analysis:**
  * **Access Volume:** Unlike the sequential test case’s simple 4n sweep, this sequence runs a longer trace (10n) that mixes repeated block references with sweep access.
  * **Non-zero Hits:** Blocks are re-referenced within a window/phase where some blocks remain resident in the 4-way set, resulting in non-zero hits.
  * **Trace Log:** Earlier mid-sequence repeats build up cache residency, while later sweeps evict blocks whose reuse distance exceeds the 4-way capacity of the set.
  * **Impact on Average Access Time and Total Access Time:** Hits reduce memory access compared to miss penalty, average memory access time drops below the miss penalty and total access time reflects both the160 access count and how often blocks are reused before eviction.
  * **Block Size vs. Cache Blocks:** Similar to how Sequential mode behaves, changing block size alters Average Memory Access Time, keeping it consistent throughout all cache block counts.

### Test Case 3: Random Sequence
| Statistic | Value Behavior |
| :--- | :--- | 
| **Total Accesses** | Consistently 64 block accesses |
| **Cache Hits** | Differs per run of the simulation, no pattern observed |
| **Cache Misses** | Differs per run of the simulation, no pattern observed |
| **Hit Rate** | Differs per run of the simulation, no pattern observed (none of the tests were able to breach 10% hit rate) |
| **Miss Rate** | Differs per run of the simulation, no pattern observed |
| **Miss Penalty** | Scales per Cache Block size |
| **Average Memory Access Time** | Differs per run of the simulation, no pattern observed |
| **Total Memory Access Time** | Differs per run of the simulation, no pattern observed |
* **Results:** For the Random sequence, 64 block indices are randomly selected within a range of 0 to 1023. This results in a consistent number of total accesses at 64. Most of the statistics differ for every run of the simulation across different configurations, the only observable pattern for the test run is that none of them were able to breach a 10% hit rate. The miss penalty however, remains to scale depending on the cache block size.
* **Deeper Analysis:**
  * **Uniform Sampling:** The workload draws 64 block indices uniformly across the range of 1024 main memory blocks, resulting in low block reuse and a hit rate below 10%.
  * **Set Sparsity:** 64 accesses across the cache set result in some ways remain empty and evictions are rare which also explains why MRU and LRU have similar statistics.
  * **Effect on Average and Total Mem Access Time:** HSince hits rarely happen, the average memory access time stays close to the miss penalty while the total memory access time is indicative of the consistent 64-access count and the heavy miss count. In terms of miss penalty though, changing the block size still scales it.

---

## 5. Comparative Analysis
*Comparisons were done using the default configuration as the basis (16 cache block count, 16 block size count, non read through policy, and repeated for 10 times), unless switching to another configuration would yield different results not already discussed in the [Results and Deeper Analysis](#4-results-and-deeper-analysis) section.*

### Test Case 1: Sequential
| Metric | 4-Way BSA + LRU | 4-Way BSA + MRU |
| :--- | :--- | :--- |
| **Total Memory Access Count** | 64 | 64 |
| **Cache Hit Count** | 0 | 16 |
| **Cache Miss Count** | 64 | 48 |
| **Cache Hit Rate** | 0.00% | 25.00% |
| **Cache Miss Rate** | 100.00% | 75.00% |
| **Miss Penalty** | 162 ns | 162 ns |
| **Average Memory Access Time** | 162.00 ns | 121.75 ns |
| **Total Memory Access Time** | 10368.00 ns | 7792.00 ns |

* **Hit and Miss Count Gap:** MRU achieved 16 cache hits and 48 misses (as stated in the results these numbers are changed depending on the cache block count) as opposed to LRU’s hit rate of 0.00% over the same 64 accesses. This is because each block sweeps 32 blocks across 4 sets. LRU evicts the oldest blocks before the second pass revisits them, while MRU evicts the most recently used blocks within each set, allowing some repeated accesses on the second pass to result in a hit.
* **Memory Access Time:** Because of the reduced cache misses for MRU, both its Average Memory Access Time and Total Memory Access Time is reduced compared to LRU's results.
* **Hit Difference for MRU and LRU:** The difference between the hit rate of the MRU and LRU is always equal to the number of cache blocks, in this case, the difference is 16 because 16 is selected in the configuration.

### Test Case 2: Mid-repeat Blocks
| Metric | 4-Way BSA + LRU | 4-Way BSA + MRU |
| :--- | :--- | :--- |
| **Total Memory Access Count** | 160 | 160 |
| **Cache Hit Count** | 16 | 68 |
| **Cache Miss Count** | 144 | 92 |
| **Cache Hit Rate** | 10.00% | 42.50% |
| **Cache Miss Rate** | 90.00% | 57.50% |
| **Miss Penalty** | 162 ns | 162 ns |
| **Average Memory Access Time** | 145.90 ns | 93.57 ns |
| **Total Memory Access Time** | 23344.00 ns | 14972.00 ns |

* **Hit and Miss Count Gap:** Out of 160 accesses, MRU captures 68 cache hits and 92 misses, while LRU only has 16 hits vs. 144 misses. Unlike the sequential test case, LRU finally gets hits on this mode, albeit less than MRU. This is because these hits register in the short local repeats of the sequence, but as the sequence sweeps through newer blocks, LRU evicts the older repeated blocks first. On the other hand, by evicting the most recently used blocks during sweeps, MRU preserves earlier blocks so they hit when the sequence circles back.
* **Memory Access Time:** Due to this gap in hit and miss counts/rates, MRU still proves to be the more optimal choice as both its Average Memory Access Time and Total Memory Access Time is lower compared to LRU’s.
* **Hit Difference for MRU and LRU:** Changing the cache block count alters the difference of MRU and LRU’s hit counts. At 4 blocks, the difference is 13, at 8 blocks, it is 26, at 16 it is 52. Every block multiplies two to the past size’s difference.

### Test Case 3: Random Sequence
*Only the last of the 10 runs was used as basis, but the analysis takes into account all 10 runs*
| Metric | 4-Way BSA + LRU | 4-Way BSA + MRU |
| :--- | :--- | :--- |
| **Total Memory Access Count** | 64 | 64 |
| **Cache Hit Count** | 0 | 2 |
| **Cache Miss Count** | 64 | 62 |
| **Cache Hit Rate** | 0.00% | 3.13% |
| **Cache Miss Rate** | 100.00% | 96.88% |
| **Miss Penalty** | 162 ns | 162 ns |
| **Average Memory Access Time** | 162.00 ns | 156.97 ns |
| **Total Memory Access Time** | 10368.00 ns | 10046.00 ns |

* **Hit and Miss Count Gap:** Throughout the 10 test runs, the hit and miss counts do not show any pattern other than the fact that none of them can breach past 10% hit rate. In some runs, LRU beats MRU, and in some, vice versa. This is because 64 accesses are drawn from 1024 blocks (0 to 1023), there is no given order of reads that the sequence can exploit. In this test in particular, with only 16 cache blocks, most repeated block references occur after the block has already been evicted, leaving both MRU and LRU without advantage. The fact that MRU is favorable in this final simulation is a mere coincidence.
* **Memory Access Time:** Due to the random sequence that is being done, the average memory time sticks close to the miss penalty per block size (given that none of the tests were able to reach above 10% hit rate). Total memory access times are also high due to this.
* **Hit Difference for MRU and LRU:** Because there are no access rules that this sequence enforces, any advantage that MRU held over the past sequences are gone, resulting in neutral statistics per simulation.

---

## 6. Running the Project
This project requires Node.js 18+ (a recent LTS is recommended).
```
npm install
npm run dev        # start the Vite dev serve
npm run build      # production build
npm run preview    # preview the production build
npm test           # run the Vitest suite
npm run lint       # ESLint
```
### Instruction For Simulator Usage
1. Open the Simulation page, and from there, choose the number of cache blocks and block size.
2. Choose a read policy, either non-load-through or load-through
3. Select a test case, either Sequential, Mid-Repeat, Random, or Custom. Random draws a fresh 64-block sequence on each run.
4. Choose Final view or Step view (with play/pause, previous/next, and speed control).
5. Finally, click Run. The LRU and MRU are both simulated. Enable ‘compare side by side’ to view both at once.

### Tests
tests/ contains Vitest suites that cover the various configuration validations, hit/miss/set mapping, victim selection, snapshot isolation, the statistics formulas for both read policies, and all 3 sequence generators (which is checked against hand-traced hit counts for n=4, block size 2).

---

## 7. Project Structure
```
src/ 
|--- core/
|    |--- CacheSimulator.js       # 4-way BSA Cache model, hit/miss logic, snapshots
|    |--- Constants.js            # Memory size, read/replacement policy enums 
|    |--- Policies.js             # LRU/MRU victim selection
|    |--- SequenceGenerator.js    # sequential, mid-repeat, random, custom parsing
|    |--- StatsCalculator.js      # hit/miss rates, miss penalty, AMAT, total time
|--- components/                  # ConfigSidebar, CacheGrid, TraceLog, StatsPanel, …
|--- routes/                      # Home, Sim, Specs, About pages
tests/                            # Vitest suites
```

---

## 8. Group Members
* **Member 1:** Casihan, Sofron Dominic
* **Member 2:** Dela Torre, Jorram
* **Member 3:** Espada, Jensel
* **Member 4:** Legaspi, Rhaizza
* **Member 5:** Raymundo, Martina

---

## 9. Screenshots
LRU - Sequential
<img width="2470" height="1421" alt="image" src="https://github.com/user-attachments/assets/91e45cdc-a91b-4bcf-b120-b9c5b90f1364" />
MRU - Sequential
<img width="2475" height="1434" alt="image" src="https://github.com/user-attachments/assets/3bbd4cbc-fa82-4de7-b0d9-982b98711a9c" />
LRU - Mid-Repeat
<img width="2470" height="1427" alt="image" src="https://github.com/user-attachments/assets/09af7c94-b1cd-48d0-8b58-673b9f58d4e5" />
MRU - Mid-Repeat
<img width="2470" height="1424" alt="image" src="https://github.com/user-attachments/assets/a2f34bf0-e3e3-424f-982e-74f84f83786b" />
LRU - Random
<img width="2467" height="1431" alt="image" src="https://github.com/user-attachments/assets/4abec91c-43bb-4a09-8bd8-0e7b015eeab9" />
MRU - Random
<img width="2471" height="1421" alt="image" src="https://github.com/user-attachments/assets/f00974f7-75d8-4c2e-af43-9d22b44415df" />

---

## 10. Repository Checklist
- [x] Source code is complete and commented
- [x] Live deployment link is added above and it is located in the repository “About” section
- [x] Video walkthrough link added above, being 5-8 minutes long, and all test cases found)
- [x] Screenshots of program output for all test cases and the specifications added to the repository
