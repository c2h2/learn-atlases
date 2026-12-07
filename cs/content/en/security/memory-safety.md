A C program asks for a user's name and stores it in an array of eight characters. Someone types twenty. The language does not stop the copy: C trusts the programmer to have checked, the programmer trusted the user to be reasonable, and the twelve extra bytes land on whatever the compiler happened to place next to the array. Sometimes that is padding and nothing happens. Sometimes it is another variable, and the program quietly computes with a value nobody assigned. Sometimes it is the bookkeeping the processor uses to find its way back from a function call, and then the person who chose those bytes has a say in what the program does next. A bug of this kind in the `fingerd` service was one of the ways the Morris worm spread across the internet in November 1988, and bugs of the same family are still, decades later, the largest single category of serious vulnerability in software written in C and C++: Microsoft reported in 2019 that about 70% of the vulnerabilities it fixed each year were memory-safety problems, and the Chromium project reported a similar share of its high-severity bugs in 2020.

This chapter explains the family and, above all, what is done about it. We define **memory safety** and its two halves, spatial and temporal. We look at the two most important bug classes — the **buffer overflow** and the **use-after-free** — on toy programs written for this lesson and run on this machine, far enough to see why they are dangerous and no further: nothing here is an attack on real software, and the chapter contains no exploit code. Then we study the defences in the order in which a defender would wish to have them: writing the check that was missing; finding bugs with compiler warnings, sanitizers and fuzzing; **mitigations** that make a remaining bug hard to turn into an attack — **stack canaries**, **non-executable memory**, **address-space layout randomisation**, control-flow integrity and memory tagging — each with a calculation of what it does and does not guarantee; and finally **memory-safe languages**, which remove the bug class instead of containing it. The layout of a process's address space is in [[operating-systems/address-spaces-paging]], C and its memory model in [[computer-systems/c-programming]] and [[computer-systems/dynamic-memory]], and stack frames in [[computer-systems/machine-code]]; we recall only what we need.

## What memory safety means

A running program manipulates **objects**: local variables, array elements, structures, blocks obtained from `malloc`. Each object occupies a range of addresses and has a **lifetime**, from its allocation to its deallocation. A pointer (or an array index, which is a pointer in disguise) is supposed to refer to one particular object.

::: definition Memory safety {#def-memory-safety}
A program execution is **memory-safe** if every memory access it performs through a pointer reads or writes only the object that the pointer was derived from, and only during that object's lifetime. A violation is

- **spatial** if the access falls outside the bounds of the object — before its first byte or after its last; and
- **temporal** if the access happens outside the object's lifetime — before it is initialised, or after it has been freed or its stack frame has been popped.

A programming language is **memory-safe** if every execution of every program written in it (outside explicitly marked unsafe parts) is memory-safe, because the compiler or the run-time system rejects or stops any access that would violate the definition.
:::

C and C++ are not memory-safe languages. Their standards say that an out-of-bounds or out-of-lifetime access has **undefined behaviour**: the implementation is allowed to do anything, and in practice it does whatever the machine instructions happen to do with the bytes that are really at that address. This was a deliberate bargain. Checking every array access costs time and needs the length of every array to be available at run time; C, designed in the early 1970s to write an operating system on a machine with 64 KiB of address space, left the checks to the programmer. Java, C#, Python, JavaScript, Go, Swift and Rust made the other choice.

The reason a memory-safety violation is a *security* problem and not only a correctness problem is that it breaks the abstraction on which all reasoning about the program rests. A programmer reads `a.is_admin = 0` and concludes that the flag is zero until some line of the program assigns to it. With a spatial violation, a write to a *different* variable can change it. Whatever policy the program was meant to enforce ([[security/security-principles#def-policy]]), its enforcement code is now computing with values chosen by whoever supplied the input.

::: definition Memory-corruption vulnerability {#def-memory-corruption}
A **memory-corruption vulnerability** is a memory-safety violation that an adversary can trigger and influence through input the program accepts: by choosing the input, the adversary chooses, at least partly, *which* memory is read or written outside the intended object and *what* is written there. The consequences are classed as

- **information disclosure**: an out-of-bounds or stale read returns data the adversary was not meant to see;
- **data corruption**: a write alters data the program relies on — a flag, a length, a file name, a pointer to data;
- **control-flow hijacking**: a write alters a **code pointer** — a return address, a function pointer, a pointer to a table of methods — so that the program jumps to a place of the adversary's choosing; and
- **denial of service**: the program crashes.
:::

The four are in rough order of how much the adversary's input must be controlled, not of how much they matter. Heartbleed, the 2014 bug in OpenSSL's implementation of the TLS heartbeat extension, was "only" an out-of-bounds read: the code trusted a length field in the request and sent back up to 64 KiB of whatever lay in memory beyond a short buffer, which could include passwords and private keys. No memory was corrupted at all.

### Where the objects live

Recall the layout of a process from [[operating-systems/address-spaces-paging#def-address-space]]. The **stack** holds one **frame** per active function call: the function's local variables, saved registers and the **return address**, the address of the instruction in the caller at which execution resumes when the function returns ([[computer-systems/machine-code#def-abi]]). On the common architectures the stack grows towards lower addresses while arrays are filled towards higher ones, so a local array sits *below* the saved registers and return address of its own frame. The **heap** holds blocks handed out by `malloc` and returned by `free`; the allocator keeps freed blocks on free lists and reuses them, and may store its own bookkeeping next to the blocks ([[computer-systems/dynamic-memory]]). Global variables and the program's code occupy their own regions, and shared libraries are mapped in between.

Two facts about this layout drive the whole chapter. First, **data and control information are neighbours**: return addresses sit among local variables, and heap objects that contain function pointers sit among heap objects that contain user-supplied text. Second, **the processor does not know where one object ends and the next begins**: a page-table entry says whether a page may be read, written or executed, but pages are 4 KiB and objects are a few bytes, so the hardware protection of [[operating-systems/address-spaces-paging#def-paging]] separates processes from each other and does nothing to separate the objects inside one process.

## Spatial errors: the buffer overflow

::: definition Buffer overflow {#def-overflow}
A **buffer** is a contiguous object intended to hold a sequence of elements, such as an array of characters. A **buffer overflow** (or overrun) is a write past the end of a buffer; a **buffer over-read** is a read past its end; an **underflow** is an access before its beginning. An overflow is a **stack overflow**, **heap overflow** or **global overflow** according to where the buffer lives. (This "stack buffer overflow" is unrelated to the exhaustion of stack space by deep recursion, which is also called a stack overflow.)
:::

The classic cause is a copy whose length is controlled by the data being copied and not by the size of the destination. C strings invite it, because a string does not carry its length: it simply continues until a zero byte, and library functions such as `strcpy`, `strcat`, `sprintf` and the notorious `gets` (removed from the language in C11) write until the source runs out.

::: example An overflow you can watch {#ex-acct}
The following toy program, written for this lesson, stores a name next to a flag. Compile it on your own machine with optimisation off and run it with a short and a long argument. What happens, and why?

```c
#include <stdio.h>
#include <string.h>

struct account {
    char name[8];      /* room for 7 characters and the terminating 0 */
    int  is_admin;     /* stored directly after name */
};

int main(int argc, char **argv) {
    struct account a = { "", 0 };
    if (argc > 1)
        strcpy(a.name, argv[1]);              /* BUG: copies until the 0 byte */
    printf("name=%.8s is_admin=%d\n", a.name, a.is_admin);
    return 0;
}
```
::: solution
```console
$ gcc -std=c17 -Wall -Wextra -O0 -o acct acct.c
$ ./acct alice
name=alice is_admin=0
$ ./acct AAAAAAAAB
name=AAAAAAAA is_admin=66
```

No line of the program assigns to `is_admin` after its initialisation, yet it changed. The argument has nine characters. `strcpy` wrote eight of them into `name[0..7]`, filling the array completely, and went on: the ninth character, `B`, whose ASCII code is $66$, went into the byte after the array, which is the first (least significant, on a little-endian machine) byte of `is_admin`, and the terminating zero byte went into the second. The compiler raised no warning, because the call is legal C; the error is in the relation between the length of the input and the size of the array, which the language does not track.

This is a **data corruption** in the sense of [[#def-memory-corruption]]: a program that later tested `if (a.is_admin)` would take the wrong branch. Notice how little the "attacker" needed to know — only that the flag follows the name.
:::
:::

Now suppose the buffer is a local variable and the copy runs further. Above the locals in the frame lie the saved registers and the return address. Overwriting the return address with arbitrary bytes makes the function "return" to an arbitrary address when it finishes — usually an unmapped one, so the process dies with a segmentation fault, and this is how such bugs are normally first noticed. But if the overwriting bytes were chosen to be the address of code that does something useful to an adversary, the program goes there instead, with all the privileges of the process. This is **control-flow hijacking** by **stack smashing**, the technique that a 1996 article by "Aleph One" made widely known, and the reason stack overflows were for years the most feared bug in network-facing software. We shall not go further into how such an attack is constructed; what matters for defence is its shape, which has three ingredients:

1. a **write primitive**: a bug that lets input overwrite memory beyond an object;
2. a **target**: something whose corruption changes behaviour — here a code pointer at a predictable distance from the buffer; and
3. a **destination**: code at an address the adversary knows, which does what the adversary wants.

Every mitigation later in the chapter removes or randomises one of the three. Canaries guard the target; non-executable memory and control-flow integrity restrict the destination; randomisation hides the addresses of both.

### Other spatial errors

Unbounded string copies are the best-known source of overflows, but not the only one.

- **Off-by-one errors.** A loop written `for (i = 0; i <= n; i++)` over an array of `n` elements, or a buffer sized for the characters of a string and not for its terminating zero, writes one element too many. One byte is often enough to matter.
- **Trusted length fields.** A file or network message says "the next field is $L$ bytes long", and the program copies or returns $L$ bytes without checking $L$ against the size of the buffer or the amount of data actually received. Heartbleed was of this kind.
- **Integer overflow in a size computation.** The program computes how much memory to allocate, the arithmetic wraps around ([[computer-systems/bits-integers]]), and the buffer is far smaller than the code that fills it believes.
- **Unchecked indices.** An index read from input is used directly, `table[i]`, with `i` negative or too large; if the element is then written, the adversary chooses *where* to write.
- **Format strings.** Passing input as the format argument of a `printf`-family function (`printf(s)` instead of `printf("%s", s)`) lets conversion specifiers in the input drive the function to read, and with one specifier write, memory the call was never given. Compilers warn about it (`-Wformat-security`), and the fix is always the same: the format is a constant.

::: example A size that wraps {#ex-wrap}
An image decoder reads a pixel count from a file header and allocates four bytes per pixel. What does the first function below allocate when the header claims `0x40000001` pixels, and how does the second avoid the problem?

```c
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>

#define MAX_PIXELS (1u << 24)                 /* the largest image we agree to decode */

static uint32_t *alloc_unchecked(uint32_t count) {
    uint32_t bytes = count * 4;               /* BUG: wraps modulo 2^32 */
    printf("unchecked: count=%u -> malloc(%u)\n", (unsigned)count, (unsigned)bytes);
    return malloc(bytes);
}

static uint32_t *alloc_checked(uint32_t count) {
    if (count == 0 || count > MAX_PIXELS)     /* validate before computing with it */
        return NULL;
    return calloc(count, sizeof(uint32_t));   /* calloc checks the product itself */
}

int main(void) {
    uint32_t count = 0x40000001u;             /* claimed by an untrusted file header */
    uint32_t *p = alloc_unchecked(count);
    uint32_t *q = alloc_checked(count);
    printf("checked: %s\n", q ? "allocated" : "refused");
    free(p);
    free(q);
    return 0;
}
```
::: solution
```console
unchecked: count=1073741825 -> malloc(4)
checked: refused
```

Unsigned 32-bit arithmetic is arithmetic modulo $2^{32}$. Here $\mathtt{0x40000001} = 2^{30} + 1$, so $4 \times (2^{30} + 1) = 2^{32} + 4 \equiv 4 \pmod{2^{32}}$: the function allocates four bytes for what the rest of the decoder believes is an array of more than a thousand million pixels. Every later write `pixels[i] = …` with $i \ge 1$ is a heap overflow, although each individual line looks correct. (Unsigned wrap-around is well defined in C, which is why the undefined-behaviour sanitizer does not report the multiplication; the bug is the unchecked assumption that the product fits.)

The checked version does two things. It applies a **policy limit** to the untrusted number before using it — no legitimate image for this application has more than $2^{24}$ pixels, and $4 \times 2^{24} = 2^{26}$ cannot wrap — and it uses `calloc(count, size)`, which is specified to fail if `count * size` cannot be represented. Either would do; together they also protect the program from being asked to allocate absurd amounts of memory.
:::
:::

## The first defence: write the check

The fix for a spatial bug is always some form of the same sentence: *know the size of the destination, and compare before writing*.

::: example Fixing the copy {#ex-fix}
Rewrite [[#ex-acct]] so that it is memory-safe for every input, and argue that it is.

::: solution
```c
#include <stdio.h>
#include <string.h>

struct account {
    char name[8];
    int  is_admin;
};

/* Copy src into dst[0..cap-1]; refuse input that does not fit. */
static int set_name(char *dst, size_t cap, const char *src) {
    size_t n = strlen(src);
    if (n >= cap)
        return -1;                            /* too long: reject, do not truncate */
    memcpy(dst, src, n + 1);                  /* n + 1 <= cap bytes, including the 0 */
    return 0;
}

int main(int argc, char **argv) {
    struct account a = { "", 0 };
    if (argc > 1 && set_name(a.name, sizeof a.name, argv[1]) != 0) {
        fprintf(stderr, "name too long\n");
        return 1;
    }
    printf("name=%.8s is_admin=%d\n", a.name, a.is_admin);
    return 0;
}
```

```console
$ ./acct_fixed alice
name=alice is_admin=0
$ ./acct_fixed AAAAAAAAB
name too long
```

The function receives the capacity of the destination as a parameter — `sizeof a.name`, computed by the compiler, not a number typed twice — and refuses input that does not fit. The safety argument is [[#prop-bounded]] below.
:::
:::

::: proposition The bounded copy is spatially safe {#prop-bounded}
Let `dst` point to the first element of an array of at least `cap` characters and `src` to a zero-terminated string that does not overlap it. Then `set_name(dst, cap, src)` writes only to `dst[0..cap-1]`, and if it returns $0$ then `dst` holds a zero-terminated copy of `src`.
:::

::: proof
Let $n$ be the value returned by `strlen(src)`, so `src[0..n-1]` are non-zero and `src[n]` is zero. If $n \ge \mathit{cap}$ the function returns $-1$ without writing anything. Otherwise $n \le \mathit{cap} - 1$, so $n + 1 \le \mathit{cap}$, and the single write, `memcpy(dst, src, n + 1)`, stores into `dst[0..n]`, a sub-range of `dst[0..cap-1]`; it reads `src[0..n]`, which lies within the string. After it, `dst[i] = src[i]` for $0 \le i \le n$; in particular `dst[n]` is zero and no earlier element is, so `dst` is a zero-terminated copy of `src`.
:::

The proof is three lines long because the function has one write and one comparison guarding it. That is the design lesson: confine raw copying to a few small functions whose safety can be argued in this way, and call those everywhere else. Three points of practice follow.

**Truncate or reject?** `snprintf(dst, cap, "%s", src)` is also spatially safe: it writes at most `cap` bytes and always terminates the string. But it silently truncates, and a truncated value can be a security bug of its own — a file name that loses its extension, a host name that becomes a different host name. Decide deliberately; when in doubt, reject. And beware of `strncpy`, which looks like the bounded version of `strcpy` but does not write a terminating zero when the source is too long, so the *next* function to read the buffer over-reads it.

**Carry the length with the pointer.** Most spatial bugs come from a pointer and its length travelling separately and getting out of step. Interfaces that pass them together — C++'s `std::span` and `std::string_view`, a `struct { char *ptr; size_t len; }` in C, slices in Go and Rust — make the check possible at every use, and make it automatic in the languages that insert it.

**Validate sizes that come from outside.** Every length, count, offset and index taken from a file, a packet or another process is untrusted input, to be compared with what was actually received and with a sensible upper limit before it is used in arithmetic, as in [[#ex-wrap]].

::: quiz
A function declares `char buf[16];` and reads a line with `fgets(buf, 32, stdin);`. Which statement is correct?

- [ ] It is safe, because `fgets` is the bounded replacement for `gets`.
- [x] It can overflow `buf` by up to 16 bytes, because the bound passed is not the size of the buffer.
- [ ] It is safe as long as the input comes from a keyboard.
- [ ] It cannot overflow, but it may leave `buf` without a terminating zero.
::: solution
`fgets(buf, n, f)` stores at most `n - 1` characters and a terminating zero, so it is safe exactly when `n` is at most the size of the buffer. Here it may write $32$ bytes into a $16$-byte array. A bounded function is only as good as the bound it is given; write `fgets(buf, sizeof buf, stdin)` so that the two cannot disagree.
:::
:::

## Temporal errors: use after free

Spatial errors are about *where* a pointer points; temporal errors are about *when* it is used.

::: definition Dangling pointers and use after free {#def-uaf}
A pointer is **dangling** if the object it referred to no longer exists: the block was passed to `free`, or the function whose local variable it pointed to has returned. A **use after free** is a read or write through a dangling pointer to a freed heap block. A **double free** passes the same block to `free` twice without an allocation in between. A **use of uninitialised memory** reads an object before anything has been stored in it, obtaining whatever the previous occupant of that memory left behind.
:::

A use after free would be harmless if freed memory stayed empty for ever. It does not: allocators reuse freed blocks, and prefer recently freed ones, because those are likely still to be in the processor's cache ([[computer-systems/dynamic-memory]]). So after `free(p)`, the next allocation of a similar size will probably receive the very same block — and now two parts of the program, the one still holding `p` and the one that received the new allocation, each believe the memory is theirs, and they disagree about its type and contents.

::: example Two owners of one block {#ex-uaf}
Run the toy program below on your own machine, first normally and then under AddressSanitizer. Explain both outputs.

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    char *session = malloc(16);
    strcpy(session, "guest");
    free(session);                            /* lifetime of the object ends here */

    char *other = malloc(16);                 /* the allocator may reuse the block */
    strcpy(other, "administrator");

    printf("session = %s\n", session);        /* BUG: use after free */
    printf("same block reused: %s\n", session == other ? "yes" : "no");
    free(other);
    return 0;
}
```
::: solution
With GCC 15 and glibc on x86-64 Linux, the plain build prints

```console
$ gcc -std=c17 -Wall -Wextra -O0 -o uaf uaf.c
uaf.c:13:5: warning: pointer 'session' used after 'free' [-Wuse-after-free]
$ ./uaf
session = administrator
same block reused: yes
```

The second `malloc(16)` returned the block that had just been freed, so `session` and `other` hold the same address, and reading "the session name" through the dangling pointer returns a string that some other part of the program wrote for another purpose. (The behaviour is undefined, so another compiler, optimisation level or allocator may print something else; that unpredictability is part of what makes such bugs hard to find by testing.) In a real program the two users of the block would be far apart — say, a parser object that was freed on an error path, and a buffer later filled from the network — and if the stale object contained a function pointer or a pointer to a method table, the bytes that the second user stored there would be used as the address of code. That is why use-after-free bugs in large C++ programs such as browsers are treated as seriously as stack overflows once were.

Here the compiler happened to notice, because the `free` and the use are a few lines apart in one function; across functions it cannot. AddressSanitizer finds the bug when the line is executed:

```console
$ gcc -std=c17 -g -fsanitize=address -o uaf_asan uaf.c
$ ./uaf_asan
==551673==ERROR: AddressSanitizer: heap-use-after-free on address 0x7147f9be0010 ...
READ of size 2 at 0x7147f9be0010 thread T0
    #3 0x58438a6bf2ad in main uaf.c:13
freed by thread T0 here:
    #1 0x58438a6bf269 in main uaf.c:8
previously allocated by thread T0 here:
    #1 0x58438a6bf23e in main uaf.c:6
SUMMARY: AddressSanitizer: heap-use-after-free uaf.c:13 in main
```

(The report is shortened and the addresses differ from run to run.) It names the three lines that matter: where the block was allocated, where it was freed and where it was used afterwards. Under the sanitizer the block was *not* reused: freed blocks are held in a **quarantine** for a while precisely so that stale uses hit memory that is still marked as freed.
:::
:::

The dangling pointer is just an address, and an address does not know that the block it names has changed hands. Everything that defends against temporal errors works by repairing that ignorance: by making sure no pointer can outlive its object (garbage collection, ownership types), by making the stale pointer recognisably stale (tags, as in [[#prop-tags]]), or by delaying reuse so that the stale access hits nothing valuable (quarantines).

In C the discipline that prevents these bugs is **ownership**: for every allocation, exactly one piece of code is responsible for freeing it, everybody else merely borrows the pointer for a period during which the owner promises not to free it, and the owner sets its pointer to `NULL` after `free`. C++ encodes the first half of this in types (`std::unique_ptr` frees its object exactly once, when the owner goes out of scope; `std::shared_ptr` counts owners), which removes most leaks and double frees. It does not remove dangling borrowers — a raw pointer, reference or iterator obtained from an owner remains valid C++ after the owner has gone — and that gap is what the borrow checker of Rust closes, as we shall see.

::: warning "The program ran correctly, so the memory bug is harmless"
A memory-safety violation has undefined behaviour, and one thing undefined behaviour is allowed to do is exactly what you expected. The overflow of [[#ex-acct]] is invisible if nobody looks at the flag; a use after free reads the old contents until the day the allocator reuses the block; an over-read returns zeros in the test environment and someone's password in production. "It passes the tests" therefore says very little, because tests use well-formed input and the damage depends on what happens to lie nearby. Treat every reported violation — from a sanitizer, a static analyser or a crash — as a bug to be fixed, not as a curiosity to be explained away. Whether it is *exploitable* is a much harder question than whether it is wrong, and the cheap answer is to fix it without finding out.
:::

## Finding the bugs before release

The second line of defence is to find violations during development, when they cost a code change. The tools belong to the secure-development process of [[security/secure-development]], which studies static analysis and fuzzing in depth; here is what each contributes to memory safety.

**Compiler warnings.** Modern compilers detect some unsafe calls and some uses after `free` within one function, as GCC did in [[#ex-uaf]]. Build with `-Wall -Wextra`, treat warnings as errors in continuous integration, and ban the functions that cannot be used safely (`gets`, and in many code bases `strcpy`, `strcat` and `sprintf`).

**Library hardening.** With optimisation on and `_FORTIFY_SOURCE` defined (the default on several Linux distributions), the C library's copying functions are replaced by variants that receive the size of the destination whenever the compiler knows it, and abort the program if the copy would exceed it. Compiling [[#ex-acct]] with `-O2` on this machine turns the silent corruption into

```console
$ gcc -std=c17 -Wall -Wextra -O2 -o acct acct.c
$ ./acct AAAAAAAAB
*** buffer overflow detected ***: terminated
```

The check costs one comparison and catches the bug in production, but only where the destination's size is known at compile time.

**Sanitizers.** AddressSanitizer (Serebryany, Bruening, Potapenko and Vyukov, 2012) instruments every memory access at compile time. It surrounds each stack, global and heap object with poisoned **red zones**, keeps a **shadow memory** recording which bytes of the address space may be accessed, and checks the shadow before every read and write; freed blocks are poisoned and quarantined. It typically slows a program by a factor of about two and uses considerably more memory, so it is a testing tool, not a deployment mitigation. Its relatives check other things: MemorySanitizer finds uses of uninitialised memory, UndefinedBehaviorSanitizer finds signed overflow, misaligned pointers and out-of-range shifts, and ThreadSanitizer finds data races.

A sanitizer reports only what the tests execute, and it has blind spots. AddressSanitizer does not report the overflow of [[#ex-acct]] at all: the write stays inside the `struct account` object, so no red zone is touched — an **intra-object overflow**. Tools complement each other; none is complete.

**Fuzzing.** Since a sanitizer needs an input that reaches the bug, the standard practice is to combine it with a **fuzzer** that generates millions of malformed inputs, guided by code coverage ([[security/secure-development]]). Parsers of file formats and network protocols written in C or C++ should be fuzzed continuously under sanitizers; much of the decline in easily found memory bugs in widely used open-source libraries since the mid-2010s is due to exactly this.

**Static analysis** can prove the absence of some violations and flag likely ones without running the program, at the price of false alarms; no analyser can be both sound and complete, for the reasons given in [[security/secure-development]].

::: quiz
A test suite runs under AddressSanitizer with no reports. What may you conclude?

- [ ] The program is memory-safe.
- [ ] The program has no heap bugs, though it may have stack bugs.
- [x] No violation that the sanitizer can detect occurred on the inputs that were run.
- [ ] The program is safe to deploy without other mitigations.
::: solution
A sanitizer is a dynamic tool: it observes the executions it is given. Bugs on paths the tests never take, bugs that need a particular input length, and violations outside its model (such as the intra-object overflow of [[#ex-acct]]) are not reported. A clean run raises confidence in proportion to the coverage of the inputs, which is why sanitizers are paired with fuzzers; it is evidence, not proof.
:::
:::

## Mitigations: making a bug hard to use

Large C and C++ code bases will contain memory bugs that review and testing miss. **Exploit mitigations** are changes to the compiler, the operating system and the hardware that leave the bug in place but break one of the three ingredients listed earlier — the write primitive, the target or the destination — so that the most likely outcome of triggering the bug is a clean crash. A crash is a denial of service, which is bad; it is much better than an intruder, and it is visible.

### Stack canaries

::: definition Stack canary {#def-canary}
A **stack canary** (or stack cookie) is a secret value, chosen at random when the process starts, that the compiler-generated entry code of a function stores in the frame between the local variables and the saved registers and return address. The function's exit code compares the stored value with the original before returning, and aborts the process if they differ.
:::

The name recalls the canaries that miners carried to warn of gas. A contiguous overflow from a local array towards the return address must pass over the canary on the way, and so must change it unless it writes the correct value. The following model, in Python so that nothing undefined happens, shows the logic of a protected frame; the real thing is two or three instructions at each end of the function.

::: example A model frame with a canary {#ex-frame}
Trace the three calls of this program, in which a 24-byte "frame" holds an 8-byte buffer, an 8-byte canary and an 8-byte return address.

```python
import secrets

BUF, CANARY, RET = 0, 8, 16          # offsets of the three fields in a 24-byte model frame

def call(data, bounded):
    frame = bytearray(24)
    canary = secrets.token_bytes(8)                    # fresh secret, unknown to the caller
    frame[CANARY:CANARY + 8] = canary
    frame[RET:RET + 8] = (0x401136).to_bytes(8, "little")   # where to resume after the call
    n = min(len(data), 8) if bounded else len(data)    # the whole difference
    frame[BUF:BUF + n] = data[:n]                      # copy into the 8-byte buffer
    if frame[CANARY:CANARY + 8] != canary:             # epilogue check before returning
        return "abort: stack smashing detected"
    return "return to " + hex(int.from_bytes(frame[RET:RET + 8], "little"))

print(call(b"hello", bounded=False))
print(call(b"A" * 20, bounded=False))
print(call(b"A" * 20, bounded=True))
```
::: solution
```console
return to 0x401136
abort: stack smashing detected
return to 0x401136
```

In the first call the five bytes fit in the buffer, the canary is intact and the function returns normally. In the second, the unbounded copy writes $20$ bytes: $8$ fill the buffer, the next $8$ replace the canary with `AAAAAAAA`, and the last $4$ change the low half of the return address. The check sees that the canary has changed and stops the program *before* the corrupted return address is used. In the third call the bounded copy never leaves the buffer. On this machine, a C function with the same bug, compiled with `-fstack-protector-strong`, ends the same way as the second call:

```console
$ ./greet AAAAAAAAAAAAAAAAAAAAAAAA
*** stack smashing detected ***: terminated
```
:::
:::

::: proposition What a canary guarantees {#prop-canary}
Suppose the canary has $b$ uniformly random bits that the adversary does not know, and that an attack must overwrite the return address by a contiguous write starting in a local buffer below the canary. Then each attempt escapes detection with probability at most $2^{-b}$, and if every attempt meets an independently chosen canary, the probability that at least one of $q$ attempts escapes detection is at most $q \cdot 2^{-b}$.
:::

::: proof
A contiguous write from the buffer to the return address covers every byte of the canary, so after it the stored canary equals the value $v$ that the adversary wrote there. The check passes only if $v$ equals the secret canary. As the secret is uniform on $2^b$ values and the adversary's choice of $v$ cannot depend on it, the two agree with probability $2^{-b}$; an attack that also needs other things to go right succeeds no more often. For $q$ attempts against independent canaries, the union bound gives at most $q \cdot 2^{-b}$.
:::

On 64-bit Linux the canary has 56 random bits (one byte is zero, so that string functions stop at it), and $2^{-56} \approx 1.4 \times 10^{-17}$: guessing is hopeless, and every wrong guess kills the process and leaves a log entry. The cost is a load, a store and a comparison per protected function, usually well under 1% of running time, which is why compilers on mainstream systems enable it by default.

The assumptions of the proposition are its limits, and each is instructive.

- *"Does not know."* If another bug — an over-read, a format-string bug — reveals stack contents, the canary is no longer secret. Information disclosure is not a lesser bug: it disarms every defence that relies on a secret.
- *"Independently chosen."* A server that handles each connection in a child created by `fork` without a fresh `exec` gives every child the same canary, so wrong guesses crash only a child and information accumulates across attempts. Servers that restart workers with fresh randomness (`fork` followed by `exec`), and rate-limit or alert on repeated crashes, restore the assumption.
- *"Contiguous write … to the return address."* A canary does not protect local variables stored below it (compilers place arrays above scalar locals to reduce this), heap objects, or function pointers elsewhere; and a bug that writes to a chosen index, not a contiguous run, can step over it.

### Non-executable memory

Early attacks placed machine code of the adversary's own inside the overflowing buffer and redirected the return address to it. That works only if the processor is willing to execute bytes that lie in the stack or heap.

::: definition W^X {#def-wx}
Under the policy **W^X** ("write xor execute", also called data execution prevention, DEP, or the NX bit after the page-table bit that implements it), every page of a process's address space is mapped writable or executable but never both: code pages are readable and executable, while the stack, the heap and global data are readable and writable and not executable. An attempt to execute an instruction from a non-executable page raises a fault.
:::

The enforcement is the page-table permission check of [[operating-systems/address-spaces-paging#def-paging]], performed by the hardware on every instruction fetch at no extra cost. It appeared in OpenBSD in 2003 and in Windows XP Service Pack 2 and Linux distributions in 2004, once processors offered a per-page execute-disable bit. W^X is a clean example of a mechanism that enforces a simple policy completely: under it, *no injected data is ever executed*. Just-in-time compilers, which must generate code at run time, comply by switching a page from writable to executable and never having both at once.

What W^X does not prevent is the reuse of code that is already executable. A corrupted return address can point at an existing function in the C library ("return-to-libc", described in 1997), and Hovav Shacham showed in 2007 that short instruction sequences already present in a program, each ending in a return, can be chained to perform arbitrary computation — **return-oriented programming**. We need only the conclusion: non-executable data removes the easiest destination, not all destinations. The adversary now needs to know *where* existing code is, which leads to the next mitigation.

### Address-space layout randomisation

::: definition ASLR {#def-aslr}
**Address-space layout randomisation** (ASLR) places the regions of a process — the stack, the heap, shared libraries and, for position-independent executables, the program itself — at base addresses chosen at random each time a program is started. The **entropy** of a region is $n$ bits if its base is chosen uniformly from $2^n$ possibilities.
:::

Relative positions *within* a region stay fixed (a library is moved as a block), and bases are multiples of the page size, so the entropy is bounded by the address bits left over: only about 16 bits for some regions in early 32-bit implementations, and, as of 2026, typically 28 bits or more for library mappings on 64-bit Linux. An attack that needs the address of a particular piece of code must now guess it, and a wrong guess usually crashes the process.

::: proposition Guessing a randomised address {#prop-aslr}
Let a region have $n$ bits of entropy, $N = 2^n$, and suppose an attempt succeeds exactly when the adversary's guess of the base is right, and otherwise crashes the process.

1. If the layout is **re-randomised** before each attempt, the probability of success within $q$ attempts is $1 - (1 - 1/N)^q \le q/N$, and the expected number of attempts until the first success is $N$.
2. If the layout **stays the same** across attempts, an adversary who never repeats a guess succeeds within $q \le N$ attempts with probability exactly $q/N$, and the expected number of attempts is $(N + 1)/2$.
:::

::: proof
(1) Each attempt meets a fresh uniform base, so it succeeds with probability $1/N$ independently of the others whatever is guessed. All $q$ fail with probability $(1 - 1/N)^q$; the bound $1 - (1 - 1/N)^q \le q/N$ is Bernoulli's inequality $(1 - x)^q \ge 1 - qx$. The number of attempts up to the first success is geometric with parameter $1/N$, whose mean is $N$.

(2) The base is one fixed value, uniform over $N$ candidates, and the adversary tries distinct candidates in some order. The position of the true base in that order is uniform on $\{1, \dots, N\}$, so it is among the first $q$ with probability $q/N$, and its expected position is $(1 + 2 + \dots + N)/N = (N + 1)/2$.
:::

So re-randomisation costs the adversary only a factor of two on average; the protection comes from $N$ and from what a failed attempt costs.

::: example How long does guessing take? {#ex-aslr}
A service restarts automatically after a crash, with a fresh layout, and an adversary can make $100$ attempts per second. Estimate the expected time to guess a base with (a) $16$ and (b) $28$ bits of entropy, and the probability in case (b) of success within one day. What should the defender add?
::: solution
By [[#prop-aslr]], the expected number of attempts is $N = 2^n$. (a) $2^{16} = 65{,}536$ attempts take about $655$ s, some eleven minutes: no protection against a patient adversary. This is in line with what Shacham and colleagues demonstrated in 2004 against a 32-bit system with 16 bits of entropy, where guessing took a few minutes. (b) $2^{28} = 268{,}435{,}456$ attempts take $2.68 \times 10^{6}$ s, about $31$ days. In one day the adversary makes $q = 8{,}640{,}000$ attempts and succeeds with probability at most $q/N \approx 0.032$.

Thirty-one days of continuous crashing, a hundred times a second, is not a stealthy attack. The defender's additions are therefore cheap and decisive: alert on repeated crashes of a service, and slow down or stop automatic restarts after a few failures. With a limit of, say, ten crashes before a human looks, the success probability is at most $10/2^{28} < 4 \times 10^{-8}$. Randomisation converts a silent compromise into a noisy one; monitoring is what collects the benefit.
:::
:::

::: widget plot
f: 1 - exp(-x/2^n); min(1, x/2^n)
x: 0, 150000
y: 0, 1
sliders: n=16:12:20:1
labels: fresh layout for each attempt; same layout for every attempt
caption: The probability that an address with $n$ bits of entropy has been guessed within $x$ attempts ([[#prop-aslr]]): $1 - (1 - 2^{-n})^x \approx 1 - e^{-x/2^n}$ with re-randomisation, and $x/2^n$ without. At $n = 16$ both curves climb to certainty within the plotted range; raise $n$ one step at a time and notice that each extra bit halves the slope, so that at $n = 20$ the curves barely leave the axis — and 64-bit systems have $28$ bits or more. Notice also how close the two curves stay while the probability is small: re-randomising helps by at most a factor of two, and the real defence is entropy plus noticing the failed attempts.
:::

Like a canary, ASLR is a secret, and a single disclosed address reveals the base of its whole region, since offsets within a region are fixed. Modern attacks on hardened targets therefore usually need *two* bugs — one that discloses, one that corrupts — which is a real increase in cost and exactly what defence in depth is supposed to achieve ([[security/security-principles#prop-layers]]).

### Control-flow integrity, tagging and containment

The three classic mitigations are complemented by newer ones, increasingly with hardware support.

- **Control-flow integrity** (CFI; Abadi, Budiu, Erlingsson and Ligatti, 2005) restricts every indirect jump, call and return to the targets that the program's own control-flow graph allows. **Shadow stacks** keep a second copy of each return address in memory that ordinary writes cannot reach, and compare on return; processors have offered them in hardware since about 2020 (Intel CET). Arm's **pointer authentication** signs return addresses and other pointers with a keyed code stored in their unused upper bits. All of these protect the *target* — code pointers — regardless of how the corrupting write came about.
- **Memory tagging** (Arm's Memory Tagging Extension, in phone processors since about 2023) gives every 16-byte granule of memory a 4-bit tag and stores a tag in the unused top bits of every pointer; the processor faults when the two differ. The allocator gives neighbouring blocks different tags and changes a block's tag when it is freed, so both spatial and temporal violations are caught, probabilistically, at low cost in production.
- **Hardened allocators** keep their bookkeeping away from user data, check it for consistency (glibc aborts with `free(): double free detected` on the simplest double frees), delay reuse and separate objects of different types or sizes, so that a stale pointer is less likely to meet an object worth corrupting.
- **Sandboxing and privilege separation** ([[security/access-control]]) accept that the parser may be compromised and limit what a compromised parser can do: run it in a process with no file-system or network access, as browsers do with their renderers. This is the only defence in the list that still helps after an attack has succeeded.

::: proposition Detection by random tags {#prop-tags}
Suppose each allocation receives a tag drawn uniformly and independently from $T = 2^t$ values, and an access is trapped when the tag in the pointer differs from the tag of the memory. Then a use after free whose block has been reallocated is trapped with probability $1 - 1/T$, and the probability that $k$ independent such accesses all go untrapped is $T^{-k}$. If the allocator guarantees that adjacent blocks, and successive occupants of a block, always have different tags, then an overflow into an adjacent block and a use after one reallocation are trapped with certainty.
:::

::: proof
The dangling pointer carries the tag $a$ of the old allocation; the memory carries the tag $b$ of the new one. They are independent and uniform, so $\Pr[a = b] = 1/T$ and the access is trapped with probability $1 - 1/T$. For $k$ independent accesses the events of coincidence are independent, giving $T^{-k}$. Under the stated guarantee, $a \ne b$ always holds for an adjacent block or for the next occupant, so those accesses always trap.
:::

With $t = 4$ a single stale access is caught with probability $15/16 \approx 94\%$ — poor by cryptographic standards, excellent for a mitigation: an attack that needs three such accesses succeeds unnoticed once in $4{,}096$ tries, and every failure is a crash report naming the faulty line, so the bug gets fixed.

## Memory-safe languages

Mitigations make exploitation harder; they do not make programs correct. The defence that removes the bug class is to write the program in a language in which [[#def-memory-safety]] holds by construction. Two mechanisms are needed, one for each half of the definition.

**Spatial safety by bounds checks.** Every array, string and slice carries its length, and every index is compared with it — at run time, or at compile time when the compiler can prove the index in range. An out-of-range index raises an error (`IndexError` in Python, an exception in Java, a panic in Rust and Go) instead of touching a neighbouring object. A Rust program that reads element $8$ of an array of eight bytes stops with

```console
thread 'main' panicked at b.rs:4:20:
index out of bounds: the len is 8 but the index is 8
```

The program still fails — the bug in its logic is still there — but it fails *safely*: the failure is a denial of service at worst, it is deterministic, and it names the line. The run-time cost of the checks is usually a few per cent, because compilers remove most of them from loops.

**Temporal safety** by one of two routes. A **garbage collector** (Java, C#, Go, Python, JavaScript) frees an object only when no reference to it remains, so a dangling reference cannot exist; the price is the collector's time, memory and pauses. **Ownership and borrowing**, checked at compile time (Rust, stable since 2015), gives each value one owner, frees the value when the owner goes out of scope, and has the compiler verify that no borrowed reference outlives the owner or coexists with a conflicting mutation. The counterpart of [[#ex-uaf]] does not compile:

```console
error[E0382]: borrow of moved value: `session`
 --> o.rs:4:20
  |
3 |     drop(session);                            // the value's lifetime ends here
  |          ------- value moved here
4 |     println!("{}", session);                  // rejected at compile time
  |                    ^^^^^^^ value borrowed here after move
```

There is no run-time cost and no collector, which is what makes this approach usable in operating-system kernels, drivers and other places where C and C++ had no rival; the price is paid by the programmer, who must structure the program so that the compiler can follow who owns what. The type-theoretic background is in [[programming-languages/type-systems]].

Three caveats keep the picture honest. First, safe languages have escape hatches — `unsafe` blocks in Rust, native extensions in Python and Java — and they call C libraries; safety holds only if that code is correct, so it should be small, isolated and reviewed with the care this chapter describes. Second, memory safety is not security: a memory-safe program can still contain injection flaws ([[security/web-security]]), missing access checks and logic errors. Third, the world's existing C and C++ will not be rewritten quickly. The practical strategy, supported by the experience reported by Android and others ([[security/secure-development]]), is to write *new* code — and especially new parsers of untrusted input — in a memory-safe language, since most vulnerabilities are found in recently written code, and to harden, fuzz and sandbox the old.

::: example Choosing defences for a decoder {#ex-choose}
A messaging service must display thumbnails of images sent by strangers. The decoder is an old C library of 60,000 lines. Rank the available defences by what they buy.
::: solution
The threat model is the worst one: complex, attacker-chosen input parsed automatically, without the user doing anything. (1) *Remove the class where affordable*: if a maintained decoder in a memory-safe language exists for the formats needed, use it; restrict the accepted formats to the few that are really required, which shrinks the attack surface at once. (2) *Contain*: whichever decoder is used, run it in a sandboxed process that receives bytes and returns pixels and can do nothing else, so that a compromise of the decoder yields a process with no files, no network and no credentials. (3) *Find the bugs*: fuzz the C library continuously under AddressSanitizer and fix what is reported. (4) *Mitigate*: build with canaries, W^X, full ASLR, `_FORTIFY_SOURCE`, CFI and, where the hardware has it, shadow stacks and memory tagging, so that a remaining bug is more likely to crash than to be exploited — and collect the crash reports. (5) *Detect*: alert on crashes of the decoder process, which [[#ex-aslr]] showed to be the signal of guessing. Steps 1 and 2 change what an attacker can achieve; steps 3 to 5 change how often and how quietly. A design with only step 4 relies entirely on secrets staying secret.
:::
:::

::: history
The danger was understood early: James P. Anderson's 1972 planning study for the US Air Force described how an overrun of a buffer could be used to subvert a system. The Morris worm of 2 November 1988 used an overflow of a buffer read with `gets` in the `fingerd` daemon as one of its ways of spreading. Aleph One's article "Smashing the stack for fun and profit" (*Phrack* 49, 1996) explained the technique to a wide audience, and defences followed quickly: Crispin Cowan and colleagues presented StackGuard, the first canary compiler, at the USENIX Security Symposium in 1998; Solar Designer published a non-executable-stack patch for Linux and the return-into-libc response to it in 1997; the PaX project introduced ASLR for Linux in 2001; OpenBSD adopted W^X in 2003. The Code Red (2001) and Slammer (2003) worms, both spreading through buffer overflows in server software, did much to persuade vendors to turn such protections on by default. Shacham and colleagues measured the weakness of 32-bit ASLR in 2004, Abadi and colleagues proposed control-flow integrity in 2005, and Shacham's return-oriented programming (2007) showed that non-executable data alone was not enough. AddressSanitizer (2012) and coverage-guided fuzzing changed how bugs are found; Heartbleed (2014) showed what an over-read can cost. Rust 1.0 was released in 2015, and from about 2019 large vendors began publishing figures — roughly 70% of serious vulnerabilities being memory-safety bugs — that moved the argument from mitigating to migrating; in 2022 and 2024 US government agencies published guidance recommending memory-safe languages for new software.
:::

## Where this leads

Memory-safety bugs are the clearest case of a lesson that recurs throughout the course: a class of flaw is best removed by a design decision, next best found by tools, and only then contained. [[security/web-security]] meets the same pattern with injection, where data is mistaken for code at the level of SQL and HTML instead of machine instructions. [[security/access-control]] supplies the sandboxes that contain a compromised component, and [[security/malware]] describes what follows when containment fails — worms such as Slammer and WannaCry spread through exactly the kind of bug studied here. [[security/secure-development]] takes up static analysis, fuzzing and the choice of languages as parts of an engineering process. For the machinery underneath, see [[computer-systems/machine-code]] for stack frames, [[computer-systems/dynamic-memory]] for allocators, [[operating-systems/address-spaces-paging]] for page permissions, and [[programming-languages/type-systems]] for what it means for a type system to guarantee safety.

::: summary
- **Memory safety** ([[#def-memory-safety]]) means every access stays within its object (**spatial**) and within its lifetime (**temporal**). C and C++ do not enforce it; violations have undefined behaviour and, when an adversary controls them, become **memory-corruption vulnerabilities** ([[#def-memory-corruption]]).
- A **buffer overflow** ([[#def-overflow]]) comes from a copy bounded by the data instead of the destination; variants include off-by-one errors, trusted length fields and wrapped size computations ([[#ex-wrap]]). The fix is to know the capacity and compare before writing ([[#prop-bounded]]).
- A **use after free** ([[#def-uaf]]) lets two parts of a program share one block without knowing it, because allocators reuse memory ([[#ex-uaf]]); ownership discipline prevents it.
- **Warnings, library hardening, sanitizers and fuzzing** find violations before release, but only on the paths that are exercised and within each tool's model.
- **Canaries** ([[#prop-canary]]), **W^X** ([[#def-wx]]) and **ASLR** ([[#prop-aslr]]) each remove one ingredient of an attack; canaries and ASLR rely on secrets, so an information leak undoes them, and failed guesses must be noticed.
- **CFI, shadow stacks, memory tagging** ([[#prop-tags]]) and **sandboxing** add layers; only sandboxing limits the damage after a successful attack.
- **Memory-safe languages** remove the bug class by bounds checks and by garbage collection or ownership; write new code, above all parsers of untrusted input, in one.
:::

## Exercises

::: exercise Counting the overflow {level=1 check="8"}
A function declares `char buf[16];` and executes `strcpy(buf, s)` where `s` is a string of $23$ characters. How many bytes are written beyond the end of `buf`? (Enter the number of bytes.)
::: solution
`strcpy` writes the $23$ characters and the terminating zero, $24$ bytes in all. The array holds $16$, so $24 - 16 = 8$ bytes are written past its end.
:::
:::

::: exercise Spatial or temporal? {level=1}
Classify each bug as a spatial or a temporal violation of [[#def-memory-safety]]: (a) a function returns the address of one of its local arrays and the caller reads through it; (b) `a[n]` is written in a loop over an array of `n` elements; (c) a block is freed in an error handler and then freed again in the common clean-up code; (d) a server returns `len` bytes from a 32-byte buffer, where `len` comes from the request.
::: solution
(a) Temporal: the array's lifetime ended when the function returned, so the pointer is dangling. (b) Spatial: an off-by-one overflow; valid indices are $0, \dots, n - 1$. (c) Temporal: a double free — the second `free` uses the block after its lifetime has ended (and may corrupt the allocator's free list, or free a block that now belongs to someone else). (d) Spatial: an over-read whenever `len` exceeds $32$; the check `len <= 32` is missing.
:::
:::

::: exercise A 16-bit size {level=1 check="64"}
A firmware routine computes the size of a table as `uint16_t bytes = count * 8;`. What value does `bytes` receive when `count` is $8200$? (Enter the number.)
::: solution
$8200 \times 8 = 65{,}600$, and a `uint16_t` holds values modulo $2^{16} = 65{,}536$, so `bytes` is $65{,}600 - 65{,}536 = 64$. A buffer of $64$ bytes will be allocated for $8200$ entries. The fix is to bound `count` (here by $8191$, or by a much smaller policy limit) before multiplying, as in [[#ex-wrap]].
:::
:::

::: exercise The missing terminator {level=2}
A programmer replaces `strcpy(name, src)` by `strncpy(name, src, sizeof name)` for a `char name[8]` and later prints `name` with `%s`. Explain what goes wrong when `src` is `"ABCDEFGHIJ"`, which kind of violation results, and give two correct alternatives.
::: solution
`strncpy` copies at most `sizeof name` $= 8$ bytes and, if the source is at least that long, writes no terminating zero. After the call `name` holds `ABCDEFGH` with no terminator, so printing it with `%s` continues reading beyond the array until some zero byte happens to occur: a buffer over-read, which may disclose neighbouring data. The write itself stayed in bounds; the bug moved from the write to the next read. Correct alternatives: reject over-long input as in [[#ex-fix]] (check `strlen(src) < sizeof name` first), or use `snprintf(name, sizeof name, "%s", src)`, which always terminates — accepting, deliberately, that the value is truncated.
:::
:::

::: exercise An off-by-one {level=2}
Find and fix the bug in this function, and say for which inputs it misbehaves.

```c
/* Store an upper-case copy of the string src in dst, which has room for cap bytes. */
static int upper(char *dst, size_t cap, const char *src) {
    size_t n = strlen(src);
    if (n > cap)
        return -1;
    for (size_t i = 0; i < n; i++)
        dst[i] = (char)toupper((unsigned char)src[i]);
    dst[n] = '\0';
    return 0;
}
```
::: solution
The function writes $n + 1$ bytes — $n$ characters and the terminator, at index $n$ — so it needs $n + 1 \le \mathit{cap}$, that is $n < \mathit{cap}$. The test `n > cap` lets through $n = \mathit{cap}$, where `dst[n]` is one byte past the end: an off-by-one overflow of a single zero byte, triggered exactly by strings whose length equals the capacity. The fix is `if (n >= cap) return -1;`. With the fix and an 8-byte destination, a 7-character string is accepted and an 8-character one refused:

```console
0
ABCDEFG
-1
```

A single stray zero byte is not harmless: it can truncate a neighbouring string or clear the low byte of a neighbouring length or pointer.
:::
:::

::: exercise Guessing against a crash limit {level=2}
A service has $24$ bits of ASLR entropy and re-randomises on every restart. (a) At $50$ attempts per second, what is the expected time until an address guess succeeds? (b) The operators configure the supervisor to stop restarting the service, and page a human, after $5$ crashes within an hour. Bound the probability that an adversary succeeds before that happens. (c) Which of the two measures — eight more bits of entropy, or the crash limit — reduces the success probability more?
::: solution
(a) By [[#prop-aslr]] the expected number of attempts is $2^{24} = 16{,}777{,}216$, which at $50$ per second takes $335{,}544$ s, about $3.9$ days. (b) The adversary gets at most $5$ failures, hence at most $5$ attempts that matter, so the success probability is at most $5/2^{24} \approx 3.0 \times 10^{-7}$. (c) Without a limit, an adversary willing to wait succeeds eventually whatever the entropy: eight more bits multiply the expected time by $256$ (to nearly three years) but leave the eventual success probability at $1$. The crash limit caps the number of attempts and so caps the probability itself. Entropy and monitoring multiply each other's value; with both, the bound is $5/2^{32} \approx 1.2 \times 10^{-9}$.
:::
:::

::: exercise Repeated tag checks {level=3}
An attack needs $k$ stale-pointer accesses in a row to go untrapped on a system with $t$-bit random tags, under the independence assumption of [[#prop-tags]]. (a) Show that the expected number of attempts until the attack first succeeds is $2^{tk}$. (b) Show that the probability that the attack succeeds before *any* attempt has been trapped is $2^{-tk}$. (c) Evaluate both for $t = 4$, $k = 2$, and explain why (b) is the number that matters to the defender.
::: solution
(a) One attempt succeeds when all $k$ accesses coincide in tag, which by [[#prop-tags]] has probability $p = T^{-k} = 2^{-tk}$. Attempts are independent, so the number of attempts to the first success is geometric with mean $1/p = 2^{tk}$. (b) "Success before any trap" means that the very first attempt succeeds: if the first attempt fails, some access in it was trapped (an attempt fails only by a tag mismatch, and a mismatch traps). So the probability is $p = 2^{-tk}$. (c) For $t = 4$ and $k = 2$: $256$ attempts on average, and probability $1/256 \approx 0.4\%$ of succeeding silently. The defender cares about (b) because the first trap produces a crash report that identifies the bug and alerts the operators; an attack that needs hundreds of visible failures against a monitored system has, for practical purposes, failed. The mitigation's value depends on someone reading the crash reports.
:::
:::

::: exercise A buffer that knows its size {level=3}
Implement in C a type `struct buf` holding a pointer to storage, a length `len` and a capacity `cap`, with a function `buf_append(b, src, n)` that appends `n` bytes or fails without changing anything. Prove that if `len <= cap` holds before a call then it holds afterwards and no byte outside the storage is written. Why is the test written `n > b->cap - b->len` and not `b->len + n > b->cap`?
::: solution
```c
#include <stdio.h>
#include <string.h>

struct buf {
    char  *data;       /* storage of cap bytes */
    size_t len;        /* bytes in use; invariant: len <= cap */
    size_t cap;
};

/* Append n bytes; returns 0 on success, -1 (changing nothing) if they do not fit. */
static int buf_append(struct buf *b, const void *src, size_t n) {
    if (n > b->cap - b->len)                  /* no overflow: len <= cap */
        return -1;
    memcpy(b->data + b->len, src, n);
    b->len += n;
    return 0;
}

int main(void) {
    char storage[8];
    struct buf b = { storage, 0, sizeof storage };
    printf("%d ", buf_append(&b, "hello", 5));
    printf("%d ", buf_append(&b, "abc", 3));
    printf("%d ", buf_append(&b, "!", 1));
    printf("len=%zu\n", b.len);
    return 0;
}
```

```console
0 0 -1 len=8
```

*Proof.* Assume $\mathit{len} \le \mathit{cap}$ on entry, so $\mathit{cap} - \mathit{len}$ is a non-negative number computed without wrap-around. If $n > \mathit{cap} - \mathit{len}$ the function returns without writing, and the invariant is unchanged. Otherwise $n \le \mathit{cap} - \mathit{len}$, so the bytes written are `data[len..len+n-1]` with $\mathit{len} + n - 1 \le \mathit{cap} - 1$: inside the storage. The new length is $\mathit{len} + n \le \mathit{cap}$, so the invariant holds again. By induction on the number of calls it holds always, provided the structure is created with `len <= cap` and only this function changes it.

The alternative test `b->len + n > b->cap` computes $\mathit{len} + n$ first, and for a huge $n$ that sum wraps modulo $2^{64}$ to a small value, the test passes, and `memcpy` overflows the storage — the bug of [[#ex-wrap]] inside the very check meant to prevent it. Subtracting on the side known to be safe avoids any wrap. Such a type, used everywhere in place of bare pointers, is what "carry the length with the pointer" means in C, and is essentially what a slice is in a memory-safe language, with the difference that there the compiler inserts the check and nobody can bypass it.
:::
:::
