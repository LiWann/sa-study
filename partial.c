extern void use(int *);
int test(int x) {
    int a = x;
    use(&a);
    int b = a + 1;
    return b;
}
