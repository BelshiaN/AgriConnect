// ✅ AdminController.java
@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:3000")
public class AdminController {

    @Autowired
    private FarmerRepository farmerRepository;

    @Autowired
    private BuyerRepository buyerRepository;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        String email = credentials.get("email");
        String password = credentials.get("password");
        if ("admin@agriconnect.com".equals(email) && "admin123".equals(password)) {
            return ResponseEntity.ok(Map.of("role", "admin"));
        }
        return ResponseEntity.status(401).body("Invalid admin credentials");
    }

    @GetMapping("/users")
    public ResponseEntity<?> getAllUsers() {
        Map<String, Object> all = new HashMap<>();
        all.put("farmers", farmerRepository.findAll());
        all.put("buyers", buyerRepository.findAll());
        return ResponseEntity.ok(all);
    }

    @PostMapping("/users/{role}/{id}/approve")
    public ResponseEntity<?> approveUser(@PathVariable String role, @PathVariable Long id) {
        if (role.equals("farmer")) {
            Farmer f = farmerRepository.findById(id).orElse(null);
            if (f != null) {
                f.setStatus("approved");
                farmerRepository.save(f);
            }
        } else if (role.equals("buyer")) {
            Buyer b = buyerRepository.findById(id).orElse(null);
            if (b != null) {
                b.setStatus("approved");
                buyerRepository.save(b);
            }
        }
        return ResponseEntity.ok("User approved successfully");
    }
}
