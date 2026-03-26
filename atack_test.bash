for i in {1..10}; do
    echo "Intento #$i"
  curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"wrong"}'
  echo -e "\n----------------------\n"
  sleep 3
done