package com.Ecommerce.demo.Components.TestData.Customers;

import com.Ecommerce.demo.Model.User.Customer;

import com.Ecommerce.demo.Repository.UserRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.ThreadLocalRandom;

@Component
@RequiredArgsConstructor
public class CustomerSeederParallelJokes {

    private final CustomerFaker customerFaker;
    private final UserRepo customerRepo;

    private static final int THREAD_COUNT = 4;     // Number of threads
    private static final int CHUNK_SIZE = 15000;   // Customers per thread
    private static final int BATCH_SIZE = 1000;    // For logging progress

    private final AtomicInteger globalCounter = new AtomicInteger(0);

    private static final String[] jokes = {
            "Why did the Java developer go broke? Because he used up all his cache! 😂",
            "I tried to make a sandwich in Java… it ended up in a loop. 🥪",
            "Parallel threads are like coffee: too many and your head explodes! ☕💥",
            "Hibernate is like magic, but sometimes the wand breaks. 🪄",
            "Why do programmers prefer dark mode? Because light attracts bugs! 🐛",
            "I would tell you a UDP joke, but you might not get it. 📡",
            "Why did the SQL query go to therapy? Too many joins. 🛋️",
            "Programmers are like ninjas… they only appear when errors happen. 🥷",
            "A user interface walks into a bar… it refuses to respond. 🍸",
            "Why did the developer go broke? Because he kept buying too many frameworks. 💸",
            "Debugging: Being the detective in a crime movie where you are also the murderer. 🕵️",
            "I love Java… but it’s a love-hate relationship. ❤️💔",
            "Why did the Java developer quit his job? He didn't get arrays. 🗂️",
            "I had a problem, so I decided to use Java. Now I have two problems. 😅",
            "How many programmers does it take to change a light bulb? None, that's a hardware problem. 💡",
            "Why was the computer cold? It left its Windows open. ❄️",
            "Why do Java developers wear glasses? Because they don’t C#. 👓",
            "Why did the coder cross the road? Because the function was undefined on the other side. 🐔",
            "There are only 10 types of people in the world: those who understand binary and those who don't. 1️⃣0️⃣",
            "Why do programmers hate nature? Too many bugs. 🐞",
            "What’s a coder’s favorite place to hang out? The Foo Bar. 🍻",
            "I told my computer I needed a break, and now it won’t stop sending me Kit-Kat ads. 🍫",
            "Why do programmers always mix up Christmas and Halloween? Because Oct 31 == Dec 25. 🎃🎄",
            "A SQL statement walks into a bar… sees two tables and asks, 'Can I join you?' 🍷",
            "Why was the JavaScript developer sad? Because he didn’t Node how to Express himself. 😢",
            "Why did the computer show up at work late? It had a hard drive. 🚗",
            "Why did the coder bring a ladder? To reach the high-level code. 🪜",
            "Why did the programmer get stuck in the shower? He read the shampoo bottle instructions: Lather, Rinse, Repeat. 🛁",
            "I told a joke about recursion… and nobody got it… except me. 🔄",
            "Why did the programmer get kicked out of school? Too many class conflicts. 🏫"
    };

    private static final String[] darkJokes = {
            "Life is like a semicolon… one wrong placement and everything ends. ⚰️",
            "I told my IDE a joke… it crashed silently. 🖤",
            "There are 10 types of people: those who understand null and those who are in eternal despair. 🕳️",
            "Sometimes, even the garbage collector can’t save your memory. 💀",
            "I tried to delete my problems… but they were still referenced. 🗑️"
    };

    public void seedAllCustomers(int totalCustomers) throws InterruptedException {
        System.out.println("🚀 Generating " + totalCustomers + " South African customers... 🇿🇦");

        List<Customer> allCustomers = customerFaker.generateCustomers(totalCustomers);
        System.out.println("🎉 Customers generated! Let's insert them into the DB...");

        List<List<Customer>> chunks = splitList(allCustomers, CHUNK_SIZE);
        ExecutorService executor = Executors.newFixedThreadPool(THREAD_COUNT);

        for (int i = 0; i < chunks.size(); i++) {
            final int chunkIndex = i + 1;
            List<Customer> chunk = chunks.get(i);

            executor.submit(() -> seedChunkWithSaveAll(chunk, chunkIndex));
        }

        executor.shutdown();
        executor.awaitTermination(2, TimeUnit.HOURS);

        System.out.println("🎉🎉 All customers seeded! The DB is officially happy 😎");
    }

    private void seedChunkWithSaveAll(List<Customer> chunk, int threadNumber) {
        int processed = 0;
        List<Customer> batch = new ArrayList<>(BATCH_SIZE);

        for (Customer customer : chunk) {
            batch.add(customer);
            processed++;

            if (batch.size() >= BATCH_SIZE) {
                customerRepo.saveAll(batch);
                globalCounter.addAndGet(batch.size());
                printProgress(threadNumber, batch.size());
                batch.clear();
            }
        }

        if (!batch.isEmpty()) {
            customerRepo.saveAll(batch);
            globalCounter.addAndGet(batch.size());
            printProgress(threadNumber, batch.size());
        }

        System.out.println("🎈 Thread " + threadNumber + " done! Total inserted so far: " + globalCounter.get() + " 😴");
    }

    private void printProgress(int threadNumber, int batchSize) {
        int totalSoFar = globalCounter.get();
        System.out.println("Thread " + threadNumber + " inserted batch of " + batchSize + " — total inserted: " + totalSoFar);
        System.out.println("😂 Joke: " + jokes[ThreadLocalRandom.current().nextInt(jokes.length)]);
        System.out.println("🖤 Dark joke: " + darkJokes[ThreadLocalRandom.current().nextInt(darkJokes.length)]);
    }

    private List<List<Customer>> splitList(List<Customer> list, int chunkSize) {
        List<List<Customer>> chunks = new ArrayList<>();
        int total = list.size();
        for (int i = 0; i < total; i += chunkSize) {
            chunks.add(list.subList(i, Math.min(total, i + chunkSize)));
        }
        return chunks;
    }
}
