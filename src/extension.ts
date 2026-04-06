import * as vscode from 'vscode';
import * as fs from 'fs';
import * as path from 'path';

interface PatternConfig {
  name: string;
  description: string;
  javaCode: string;
  classDiagram: string;
}

const PATTERNS: { [key: string]: PatternConfig } = {
  'Factory Method': {
    name: 'Factory Method',
    description: 'Khi cần tạo object đa dạng mà không sửa code gốc.',
    javaCode: `interface Product {
    void display();
}

class ConcreteProductA implements Product {
    @Override
    public void display() {
        System.out.println("Product A");
    }
}

class ConcreteProductB implements Product {
    @Override
    public void display() {
        System.out.println("Product B");
    }
}

abstract class Creator {
    public abstract Product factoryMethod();
    
    public void businessLogic() {
        Product product = factoryMethod();
        product.display();
    }
}

class ConcreteCreatorA extends Creator {
    @Override
    public Product factoryMethod() {
        return new ConcreteProductA();
    }
}

class ConcreteCreatorB extends Creator {
    @Override
    public Product factoryMethod() {
        return new ConcreteProductB();
    }
}

public class Main {
    public static void main(String[] args) {
        Creator creatorA = new ConcreteCreatorA();
        creatorA.businessLogic();
        
        Creator creatorB = new ConcreteCreatorB();
        creatorB.businessLogic();
    }
}`,
    classDiagram: `
    [Creator]
         ^
         |
    _____|_____
    |         |
[ConcreteCreatorA] [ConcreteCreatorB]
    |         |
    v         v
  [Product]
    ^
    |
____|____
|        |
[ProductA] [ProductB]
`
  },
  'Abstract Factory': {
    name: 'Abstract Factory',
    description: 'Abstract Factory cung cấp một interface để tạo các nhóm (family) các object liên quan mà không cần chỉ rõ lớp cụ thể của từng object.',
    javaCode: `interface Button {
    void render();
}

interface Checkbox {
    void render();
}

class WindowsButton implements Button {
    @Override
    public void render() {
        System.out.println("Rendering Windows Button");
    }
}

class MacButton implements Button {
    @Override
    public void render() {
        System.out.println("Rendering Mac Button");
    }
}

class WindowsCheckbox implements Checkbox {
    @Override
    public void render() {
        System.out.println("Rendering Windows Checkbox");
    }
}

class MacCheckbox implements Checkbox {
    @Override
    public void render() {
        System.out.println("Rendering Mac Checkbox");
    }
}

interface GUIFactory {
    Button createButton();
    Checkbox createCheckbox();
}

class WindowsFactory implements GUIFactory {
    @Override
    public Button createButton() {
        return new WindowsButton();
    }
    
    @Override
    public Checkbox createCheckbox() {
        return new WindowsCheckbox();
    }
}

class MacFactory implements GUIFactory {
    @Override
    public Button createButton() {
        return new MacButton();
    }
    
    @Override
    public Checkbox createCheckbox() {
        return new MacCheckbox();
    }
}

class Application {
    private GUIFactory factory;
    private Button button;
    private Checkbox checkbox;
    
    public Application(GUIFactory factory) {
        this.factory = factory;
    }
    
    public void createUI() {
        button = factory.createButton();
        checkbox = factory.createCheckbox();
    }
    
    public void render() {
        button.render();
        checkbox.render();
    }
}

public class Main {
    public static void main(String[] args) {
        GUIFactory factory = new WindowsFactory();
        Application app = new Application(factory);
        app.createUI();
        app.render();
        
        factory = new MacFactory();
        app = new Application(factory);
        app.createUI();
        app.render();
    }
}`,
    classDiagram: `
    [GUIFactory]
         ^
         |
    _____|_____
    |         |
[WindowsFactory] [MacFactory]
    |         |
    +----+----+
         |
    [Button] [Checkbox]
         ^         ^
         |         |
    _____|_    ____|___
    |     |    |      |
  [Win] [Mac] [Win] [Mac]
`
  },
  'Strategy': {
    name: 'Strategy',
    description: 'Khi cần chọn thuật toán/gợi ý linh hoạt, mở rộng tính năng.',
    javaCode: `interface PaymentStrategy {
    void pay(double amount);
}

class CreditCardPayment implements PaymentStrategy {
    private String cardNumber;
    
    public CreditCardPayment(String cardNumber) {
        this.cardNumber = cardNumber;
    }
    
    @Override
    public void pay(double amount) {
        System.out.println("Paid " + amount + " using Credit Card: " + cardNumber);
    }
}

class PayPalPayment implements PaymentStrategy {
    private String email;
    
    public PayPalPayment(String email) {
        this.email = email;
    }
    
    @Override
    public void pay(double amount) {
        System.out.println("Paid " + amount + " using PayPal: " + email);
    }
}

class BitcoinPayment implements PaymentStrategy {
    private String walletAddress;
    
    public BitcoinPayment(String walletAddress) {
        this.walletAddress = walletAddress;
    }
    
    @Override
    public void pay(double amount) {
        System.out.println("Paid " + amount + " using Bitcoin: " + walletAddress);
    }
}

class ShoppingCart {
    private PaymentStrategy strategy;
    
    public void setPaymentStrategy(PaymentStrategy strategy) {
        this.strategy = strategy;
    }
    
    public void checkout(double amount) {
        if (strategy == null) {
            System.out.println("Please select a payment strategy");
            return;
        }
        strategy.pay(amount);
    }
}

public class Main {
    public static void main(String[] args) {
        ShoppingCart cart = new ShoppingCart();
        
        cart.setPaymentStrategy(new CreditCardPayment("1234-5678-9012-3456"));
        cart.checkout(100.0);
        
        cart.setPaymentStrategy(new PayPalPayment("user@example.com"));
        cart.checkout(50.0);
        
        cart.setPaymentStrategy(new BitcoinPayment("1A1z7agoat5w2mmZAxC5qrSpV5crQv1xa"));
        cart.checkout(75.0);
    }
}`,
    classDiagram: `
    [PaymentStrategy]
         ^
         |
    _____|___________
    |       |       |
[Credit] [PayPal] [Bitcoin]

[ShoppingCart] ---uses---> [PaymentStrategy]
`
  },
  'State': {
    name: 'State',
    description: 'Quản lý hành vi theo trạng thái, logic rõ ràng, tránh if-else dài.',
    javaCode: `interface State {
    void turnOn(Television tv);
    void turnOff(Television tv);
    void changeChannel(Television tv, int channel);
}

class OnState implements State {
    @Override
    public void turnOn(Television tv) {
        System.out.println("TV is already on");
    }
    
    @Override
    public void turnOff(Television tv) {
        System.out.println("Turning off TV");
        tv.setState(new OffState());
    }
    
    @Override
    public void changeChannel(Television tv, int channel) {
        System.out.println("Changing to channel " + channel);
    }
}

class OffState implements State {
    @Override
    public void turnOn(Television tv) {
        System.out.println("Turning on TV");
        tv.setState(new OnState());
    }
    
    @Override
    public void turnOff(Television tv) {
        System.out.println("TV is already off");
    }
    
    @Override
    public void changeChannel(Television tv, int channel) {
        System.out.println("Cannot change channel, TV is off");
    }
}

class Television {
    private State state;
    
    public Television() {
        this.state = new OffState();
    }
    
    public void setState(State state) {
        this.state = state;
    }
    
    public void turnOn() {
        state.turnOn(this);
    }
    
    public void turnOff() {
        state.turnOff(this);
    }
    
    public void changeChannel(int channel) {
        state.changeChannel(this, channel);
    }
}

public class Main {
    public static void main(String[] args) {
        Television tv = new Television();
        
        tv.turnOn();
        tv.changeChannel(5);
        tv.changeChannel(10);
        tv.turnOff();
        tv.changeChannel(7);
        tv.turnOn();
    }
}`,
    classDiagram: `
    [State]
      ^
      |
  ____|____
  |       |
[OnState] [OffState]

[Television] --has--> [State]
             --changes-->
`
  },
  'Decorator': {
    name: 'Decorator',
    description: 'Decorator cho phép thêm hành vi (behavior) cho object tại runtime mà không thay đổi code của class gốc.',
    javaCode: `interface Coffee {
    double cost();
    String getDescription();
}

class SimpleCoffee implements Coffee {
    @Override
    public double cost() {
        return 2.0;
    }
    
    @Override
    public String getDescription() {
        return "Simple Coffee";
    }
}

abstract class CoffeeDecorator implements Coffee {
    protected Coffee coffee;
    
    public CoffeeDecorator(Coffee coffee) {
        this.coffee = coffee;
    }
}

class MilkDecorator extends CoffeeDecorator {
    public MilkDecorator(Coffee coffee) {
        super(coffee);
    }
    
    @Override
    public double cost() {
        return coffee.cost() + 0.5;
    }
    
    @Override
    public String getDescription() {
        return coffee.getDescription() + " + Milk";
    }
}

class SugarDecorator extends CoffeeDecorator {
    public SugarDecorator(Coffee coffee) {
        super(coffee);
    }
    
    @Override
    public double cost() {
        return coffee.cost() + 0.25;
    }
    
    @Override
    public String getDescription() {
        return coffee.getDescription() + " + Sugar";
    }
}

class CaramelDecorator extends CoffeeDecorator {
    public CaramelDecorator(Coffee coffee) {
        super(coffee);
    }
    
    @Override
    public double cost() {
        return coffee.cost() + 0.75;
    }
    
    @Override
    public String getDescription() {
        return coffee.getDescription() + " + Caramel";
    }
}

public class Main {
    public static void main(String[] args) {
        Coffee coffee = new SimpleCoffee();
        System.out.println(coffee.getDescription() + " - \$" + coffee.cost());
        
        coffee = new MilkDecorator(coffee);
        System.out.println(coffee.getDescription() + " - \$" + coffee.cost());
        
        coffee = new SugarDecorator(coffee);
        System.out.println(coffee.getDescription() + " - \$" + coffee.cost());
        
        coffee = new CaramelDecorator(coffee);
        System.out.println(coffee.getDescription() + " - \$" + coffee.cost());
    }
}`,
    classDiagram: `
    [Coffee]
      ^
      |
  [SimpleCoffee]  [CoffeeDecorator]
                      ^
                      |
                  ____|____
                  |  |    |
              [Milk] [Sugar] [Caramel]
`
  },
  'Adapter': {
    name: 'Adapter',
    description: 'Khi kết nối hệ thống legacy (công nghệ cũ) hoặc API khác, tránh thay đổi core logic.',
    javaCode: `interface PaymentProcessor {
    void processPayment(double amount);
}

class LegacyBillingSystem {
    public void charge(String account, double amount) {
        System.out.println("Legacy System: Charging " + amount + " to account " + account);
    }
}

class PaymentAdapter implements PaymentProcessor {
    private LegacyBillingSystem legacySystem;
    private String accountNumber;
    
    public PaymentAdapter(LegacyBillingSystem legacySystem, String accountNumber) {
        this.legacySystem = legacySystem;
        this.accountNumber = accountNumber;
    }
    
    @Override
    public void processPayment(double amount) {
        legacySystem.charge(accountNumber, amount);
    }
}

class ModernPaymentApplication {
    private PaymentProcessor processor;
    
    public ModernPaymentApplication(PaymentProcessor processor) {
        this.processor = processor;
    }
    
    public void executePayment(double amount) {
        System.out.println("Processing payment of \$" + amount);
        processor.processPayment(amount);
        System.out.println("Payment completed");
    }
}

public class Main {
    public static void main(String[] args) {
        LegacyBillingSystem legacySystem = new LegacyBillingSystem();
        PaymentProcessor adapter = new PaymentAdapter(legacySystem, "ACC123456");
        
        ModernPaymentApplication app = new ModernPaymentApplication(adapter);
        app.executePayment(100.0);
    }
}`,
    classDiagram: `
    [PaymentProcessor] (interface)
           ^
           |
    [PaymentAdapter]
           |
           ----uses----> [LegacyBillingSystem]

    [ModernPaymentApplication] --uses--> [PaymentProcessor]
`
  },
  'Observer': {
    name: 'Observer',
    description: 'Khi cần notify nhiều đối tượng khi trạng thái thay đổi, giảm coupling.',
    javaCode: `import java.util.ArrayList;
import java.util.List;

interface Observer {
    void update(String news);
}

class Subscriber implements Observer {
    private String name;
    
    public Subscriber(String name) {
        this.name = name;
    }
    
    @Override
    public void update(String news) {
        System.out.println(name + " received: " + news);
    }
}

class NewsPublisher {
    private List<Observer> subscribers = new ArrayList<>();
    
    public void subscribe(Observer observer) {
        subscribers.add(observer);
        System.out.println("New subscriber added");
    }
    
    public void unsubscribe(Observer observer) {
        subscribers.remove(observer);
        System.out.println("Subscriber removed");
    }
    
    public void publishNews(String news) {
        System.out.println("Publishing: " + news);
        for (Observer subscriber : subscribers) {
            subscriber.update(news);
        }
    }
}

public class Main {
    public static void main(String[] args) {
        NewsPublisher publisher = new NewsPublisher();
        
        Observer subscriber1 = new Subscriber("Alice");
        Observer subscriber2 = new Subscriber("Bob");
        Observer subscriber3 = new Subscriber("Charlie");
        
        publisher.subscribe(subscriber1);
        publisher.subscribe(subscriber2);
        publisher.subscribe(subscriber3);
        
        publisher.publishNews("Breaking News: Design Patterns");
        
        publisher.unsubscribe(subscriber2);
        
        publisher.publishNews("Another Update");
    }
}`,
    classDiagram: `
    [Observer] (interface)
         ^
         |
    [Subscriber]

    [NewsPublisher]
         |
    notifies
         |
         v
    [List<Observer>]
`
  }
};

export function activate(context: vscode.ExtensionContext) {
  const disposable = vscode.commands.registerCommand(
    'design-pattern-generator.generate',
    async () => {
      await generatePattern();
    }
  );

  context.subscriptions.push(disposable);
}

async function generatePattern(): Promise<void> {
  // Check if workspace is open
  if (!vscode.workspace.workspaceFolders || vscode.workspace.workspaceFolders.length === 0) {
    vscode.window.showErrorMessage('Vui lòng mở một thư mục (Workspace) trước khi tạo pattern!');
    return;
  }

  // Show QuickPick
  const selectedPattern = await vscode.window.showQuickPick(
    Object.keys(PATTERNS),
    {
      placeHolder: 'Chọn Design Pattern'
    }
  );

  // Handle cancellation
  if (!selectedPattern) {
    return;
  }

  const patternConfig = PATTERNS[selectedPattern];
  const workspaceFolderUri = vscode.workspace.workspaceFolders[0].uri;
  const patternFolderPath = path.join(workspaceFolderUri.fsPath, selectedPattern);

  // Check if folder already exists
  if (fs.existsSync(patternFolderPath)) {
    vscode.window.showErrorMessage(
      `Thư mục ${selectedPattern} đã tồn tại! Vui lòng xóa hoặc đổi tên thư mục cũ.`
    );
    return;
  }

  try {
    // Create the pattern folder
    fs.mkdirSync(patternFolderPath, { recursive: true });

    // Create Main.java
    const javaFilePath = path.join(patternFolderPath, 'Main.java');
    fs.writeFileSync(javaFilePath, patternConfig.javaCode);

    // Create theory.txt with Vietnamese context
    const theoryContent = generateTheoryContent(patternConfig);
    const theoryFilePath = path.join(patternFolderPath, 'theory.txt');
    fs.writeFileSync(theoryFilePath, theoryContent);

    // Auto-open Main.java
    const javaFileUri = vscode.Uri.file(javaFilePath);
    const document = await vscode.workspace.openTextDocument(javaFileUri);
    await vscode.window.showTextDocument(document);

    // Show success message
    vscode.window.showInformationMessage(`Đã tạo thành công pattern ${selectedPattern}!`);
  } catch (error) {
    vscode.window.showErrorMessage(`Lỗi khi tạo pattern: ${error}`);
  }
}

function generateTheoryContent(patternConfig: PatternConfig): string {
  const content = `Pattern Name: ${patternConfig.name}

Lý do chọn: ${patternConfig.description}

Class Diagram:
${patternConfig.classDiagram}`;

  return content;
}

export function deactivate() {}
