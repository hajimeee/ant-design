import React from 'react';
import moment from 'moment';
import {
  Layout,
  Menu,
  Card,
  Table,
  Button,
  Input,
  Modal,
  Tag,
  Select,
  InputNumber,
  Upload,
  DatePicker,
  Row,
  Col,
  Divider,
  Badge,
  Alert,
  message,
} from 'antd';

const { Sider, Content } = Layout;
const { TextArea } = Input;
const { Option } = Select;
const { RangePicker } = DatePicker;

const formatCurrency = value => `¥${Number(value || 0).toFixed(2)}`;
const formatSeq = value => (`000${value}`).slice(-3);

const initialSuppliers = [
  {
    id: 'SUP-1001',
    name: '华东纸品供应商',
    level: 'A',
    contact: '周雨婷',
    phone: '138-4211-8899',
    city: '上海',
    status: '合作中',
    address: '上海市浦东新区张江路 88 号',
    remark: '支持月结，交付准时。',
  },
  {
    id: 'SUP-1002',
    name: '南方餐饮原料',
    level: 'B',
    contact: '李浩然',
    phone: '136-7782-1600',
    city: '广州',
    status: '合作中',
    address: '广州市天河区体育西路 20 号',
    remark: '需要提前 7 天下单。',
  },
  {
    id: 'SUP-1003',
    name: '北辰物流设备',
    level: 'A',
    contact: '郑峻峰',
    phone: '139-9008-3377',
    city: '北京',
    status: '观察中',
    address: '北京市顺义区空港工业园',
    remark: '新上线供货，建议小批量试采。',
  },
];

const initialProducts = [
  {
    id: 'PRO-2001',
    name: 'A4 打印纸 80g',
    shortName: 'A4纸',
    category: '办公',
    unit: '箱',
    price: 128,
    supplierId: 'SUP-1001',
    inStock: 120,
    inTransit: 30,
    shortage: 10,
  },
  {
    id: 'PRO-2002',
    name: '深烘咖啡豆 1kg',
    shortName: '深烘豆',
    category: '餐饮',
    unit: '袋',
    price: 96,
    supplierId: 'SUP-1002',
    inStock: 35,
    inTransit: 20,
    shortage: 5,
  },
  {
    id: 'PRO-2003',
    name: '防静电手套',
    shortName: '手套',
    category: '耗材',
    unit: '盒',
    price: 45,
    supplierId: 'SUP-1003',
    inStock: 90,
    inTransit: 12,
    shortage: 0,
  },
  {
    id: 'PRO-2004',
    name: '瓦楞纸箱 60cm',
    shortName: '纸箱',
    category: '包装',
    unit: '捆',
    price: 72,
    supplierId: 'SUP-1001',
    inStock: 50,
    inTransit: 40,
    shortage: 8,
  },
  {
    id: 'PRO-2005',
    name: '冷链保温箱',
    shortName: '保温箱',
    category: '物流',
    unit: '个',
    price: 260,
    supplierId: 'SUP-1003',
    inStock: 18,
    inTransit: 6,
    shortage: 4,
  },
];

const buildOrderTotal = items => items.reduce((sum, item) => {
  return sum + Number(item.quantity || 0) * Number(item.price || 0);
}, 0);

const buildSalesOrder = (order) => {
  const total = buildOrderTotal(order.items);
  return Object.assign({}, order, { total });
};

const buildPurchaseOrder = (order) => {
  const total = buildOrderTotal(order.items);
  return Object.assign({}, order, { total });
};

const initialSalesOrders = [
  buildSalesOrder({
    id: 'SO-20260108-001',
    code: 'SO-20260108-001',
    customer: '星火科技',
    date: '2026-01-08',
    status: '已发货',
    channel: '线上商城',
    items: [
      { id: 'SOI-001', productId: 'PRO-2001', name: 'A4 打印纸 80g', quantity: 20, price: 128 },
      { id: 'SOI-002', productId: 'PRO-2004', name: '瓦楞纸箱 60cm', quantity: 8, price: 72 },
    ],
  }),
  buildSalesOrder({
    id: 'SO-20260115-002',
    code: 'SO-20260115-002',
    customer: '海岸咖啡',
    date: '2026-01-15',
    status: '待出库',
    channel: '线下批发',
    items: [
      { id: 'SOI-003', productId: 'PRO-2002', name: '深烘咖啡豆 1kg', quantity: 30, price: 96 },
    ],
  }),
  buildSalesOrder({
    id: 'SO-20260122-003',
    code: 'SO-20260122-003',
    customer: '正泰制造',
    date: '2026-01-22',
    status: '已完成',
    channel: '项目合作',
    items: [
      { id: 'SOI-004', productId: 'PRO-2003', name: '防静电手套', quantity: 40, price: 45 },
      { id: 'SOI-005', productId: 'PRO-2005', name: '冷链保温箱', quantity: 4, price: 260 },
    ],
  }),
];

const initialPurchaseOrders = [
  buildPurchaseOrder({
    id: 'PO-20260106-001',
    code: 'PO-20260106-001',
    supplierId: 'SUP-1001',
    supplierName: '华东纸品供应商',
    date: '2026-01-06',
    status: '已入库',
    items: [
      { id: 'POI-001', name: 'A4 打印纸 80g', quantity: 60, price: 92 },
      { id: 'POI-002', name: '瓦楞纸箱 60cm', quantity: 30, price: 55 },
    ],
  }),
  buildPurchaseOrder({
    id: 'PO-20260118-002',
    code: 'PO-20260118-002',
    supplierId: 'SUP-1002',
    supplierName: '南方餐饮原料',
    date: '2026-01-18',
    status: '在途',
    items: [
      { id: 'POI-003', name: '深烘咖啡豆 1kg', quantity: 50, price: 72 },
    ],
  }),
];

export default class ERP extends React.Component {
  state = {
    activeModule: 'suppliers',
    suppliers: initialSuppliers,
    products: initialProducts,
    salesOrders: initialSalesOrders,
    purchaseOrders: initialPurchaseOrders,
    supplierDetailVisible: false,
    productDetailVisible: false,
    salesDetailVisible: false,
    purchaseDetailVisible: false,
    selectedSupplier: null,
    selectedProduct: null,
    selectedSalesOrder: null,
    selectedPurchaseOrder: null,
    editingProductId: null,
    editingShortName: '',
    salesSearch: '',
    inventorySearch: '',
    purchaseText: '',
    purchaseSupplierId: initialSuppliers[0].id,
    purchaseRecognizedItems: [],
    financeRange: [moment().subtract(30, 'days'), moment()],
  };

  handleMenuClick = ({ key }) => {
    this.setState({ activeModule: key });
  }

  openSupplierDetail = record => {
    this.setState({ supplierDetailVisible: true, selectedSupplier: record });
  }

  openProductDetail = record => {
    this.setState({ productDetailVisible: true, selectedProduct: record });
  }

  closeSupplierDetail = () => {
    this.setState({ supplierDetailVisible: false });
  }

  closeProductDetail = () => {
    this.setState({ productDetailVisible: false });
  }

  openSalesDetail = record => {
    this.setState({ salesDetailVisible: true, selectedSalesOrder: record });
  }

  closeSalesDetail = () => {
    this.setState({ salesDetailVisible: false });
  }

  openPurchaseDetail = record => {
    this.setState({ purchaseDetailVisible: true, selectedPurchaseOrder: record });
  }

  closePurchaseDetail = () => {
    this.setState({ purchaseDetailVisible: false });
  }

  startEditShortName = (record) => {
    this.setState({
      editingProductId: record.id,
      editingShortName: record.shortName || '',
    });
  }

  handleShortNameChange = (e) => {
    this.setState({ editingShortName: e.target.value });
  }

  saveShortName = () => {
    this.setState((prevState) => {
      const products = prevState.products.map((product) => {
        if (product.id === prevState.editingProductId) {
          return Object.assign({}, product, { shortName: prevState.editingShortName });
        }
        return product;
      });
      return {
        products,
        editingProductId: null,
        editingShortName: '',
      };
    }, () => message.success('商品简称已更新'));
  }

  cancelEditShortName = () => {
    this.setState({
      editingProductId: null,
      editingShortName: '',
    });
  }

  handleSalesSearch = (value) => {
    this.setState({ salesSearch: value });
  }

  handleSalesPriceChange = (orderId, itemId, value) => {
    const price = Number(value || 0);
    this.setState((prevState) => {
      const salesOrders = prevState.salesOrders.map((order) => {
        if (order.id !== orderId) {
          return order;
        }
        const items = order.items.map((item) => {
          if (item.id !== itemId) {
            return item;
          }
          return Object.assign({}, item, { price });
        });
        return Object.assign({}, order, {
          items,
          total: buildOrderTotal(items),
        });
      });
      const selectedSalesOrder = prevState.selectedSalesOrder &&
        prevState.selectedSalesOrder.id === orderId
        ? salesOrders.find(order => order.id === orderId)
        : prevState.selectedSalesOrder;
      return { salesOrders, selectedSalesOrder };
    });
  }

  handleSalesImport = (file) => {
    const reader = new FileReader();
    reader.onload = () => {
      const text = reader.result || '';
      const items = this.parseSalesText(text);
      const fallbackItem = {
        id: `SOI-${Date.now()}`,
        productId: initialProducts[0].id,
        name: initialProducts[0].name,
        quantity: 10,
        price: initialProducts[0].price,
      };
      const orderItems = items.length ? items : [fallbackItem];
      const code = this.createSalesCode();
      const nextOrder = buildSalesOrder({
        id: code,
        code,
        customer: file.name.replace(/\.[^.]+$/, '') || 'Excel 导入客户',
        date: moment().format('YYYY-MM-DD'),
        status: '待出库',
        channel: 'Excel 导入',
        items: orderItems,
      });
      this.setState(prevState => ({
        salesOrders: [nextOrder].concat(prevState.salesOrders),
      }));
      message.success('销售单已导入，支持 CSV/文本格式预览。');
    };
    reader.onerror = () => message.error('读取文件失败，请重试。');
    reader.readAsText(file);
    return false;
  }

  parseSalesText = (text) => {
    const rows = text.split(/\r?\n/).map(row => row.trim()).filter(Boolean);
    const items = [];
    rows.forEach((row, index) => {
      const cols = row.split(/,|\t/).map(col => col.trim()).filter(Boolean);
      if (cols.length >= 3) {
        const quantity = Number(cols[1]);
        const price = Number(cols[2]);
        if (!Number.isNaN(quantity) && !Number.isNaN(price)) {
          items.push({
            id: `SOI-IMPORT-${index}`,
            name: cols[0],
            quantity,
            price,
          });
        }
      }
    });
    return items;
  }

  createSalesCode = () => {
    const dateKey = moment().format('YYYYMMDD');
    const currentCount = this.state.salesOrders.filter(order => order.code.indexOf(`SO-${dateKey}`) === 0).length;
    return `SO-${dateKey}-${formatSeq(currentCount + 1)}`;
  }

  handlePurchaseTextChange = (e) => {
    this.setState({ purchaseText: e.target.value });
  }

  handlePurchaseSupplierChange = (value) => {
    this.setState({ purchaseSupplierId: value });
  }

  recognizePurchaseText = () => {
    const { purchaseText, products } = this.state;
    const lines = purchaseText.split(/\n|;|；/).map(line => line.trim()).filter(Boolean);
    const recognized = [];
    const unmatched = [];
    lines.forEach((line, index) => {
      const match = line.match(/^\s*([^\d]+?)\s*(?:[xX*×]\s*)?(\d+(?:\.\d+)?)\s*$/);
      if (!match) {
        unmatched.push(line);
        return;
      }
      const name = match[1].trim();
      const quantity = Number(match[2]);
      const product = products.find(item => item.name === name || item.shortName === name);
      recognized.push({
        id: `POI-REC-${index}`,
        name,
        quantity,
        price: product ? product.price : 0,
      });
    });
    if (!recognized.length) {
      message.warning('未识别到有效条目，请检查输入格式。');
    }
    if (unmatched.length) {
      message.warning('部分行无法识别，将跳过处理。');
    }
    this.setState({ purchaseRecognizedItems: recognized });
  }

  createPurchaseOrder = () => {
    const { purchaseRecognizedItems, purchaseSupplierId, suppliers } = this.state;
    if (!purchaseRecognizedItems.length) {
      message.warning('请先识别文本并确认明细。');
      return;
    }
    const supplier = suppliers.find(item => item.id === purchaseSupplierId);
    const dateKey = moment().format('YYYYMMDD');
    const currentCount = this.state.purchaseOrders.filter(order => order.code.indexOf(`PO-${dateKey}`) === 0).length;
    const code = `PO-${dateKey}-${formatSeq(currentCount + 1)}`;
    const nextOrder = buildPurchaseOrder({
      id: code,
      code,
      supplierId: purchaseSupplierId,
      supplierName: supplier ? supplier.name : '未知供应商',
      date: moment().format('YYYY-MM-DD'),
      status: '待确认',
      items: purchaseRecognizedItems,
    });
    this.setState(prevState => ({
      purchaseOrders: [nextOrder].concat(prevState.purchaseOrders),
      purchaseRecognizedItems: [],
      purchaseText: '',
    }));
    message.success('采购单已生成。');
  }

  getSupplierName = (id) => {
    const supplier = this.state.suppliers.find(item => item.id === id);
    return supplier ? supplier.name : '-';
  }

  getFilteredSalesOrders = () => {
    const { salesSearch, salesOrders } = this.state;
    const keyword = salesSearch.trim().toLowerCase();
    if (!keyword) {
      return salesOrders;
    }
    return salesOrders.filter(order => (
      order.code.toLowerCase().indexOf(keyword) > -1 ||
      order.customer.toLowerCase().indexOf(keyword) > -1
    ));
  }

  getFilteredInventory = () => {
    const { inventorySearch, products } = this.state;
    const keyword = inventorySearch.trim().toLowerCase();
    if (!keyword) {
      return products;
    }
    return products.filter(product => (
      product.name.toLowerCase().indexOf(keyword) > -1 ||
      (product.shortName || '').toLowerCase().indexOf(keyword) > -1
    ));
  }

  updateInventorySearch = (e) => {
    this.setState({ inventorySearch: e.target.value });
  }

  handleFinanceRangeChange = (dates) => {
    this.setState({ financeRange: dates });
  }

  getFinanceSummary = () => {
    const { financeRange, salesOrders, purchaseOrders } = this.state;
    if (!financeRange || financeRange.length !== 2) {
      return { revenue: 0, expense: 0, records: [] };
    }
    const [start, end] = financeRange;
    const inRange = dateStr => (
      moment(dateStr).isSameOrAfter(start, 'day') && moment(dateStr).isSameOrBefore(end, 'day')
    );
    const salesInRange = salesOrders.filter(order => inRange(order.date));
    const purchaseInRange = purchaseOrders.filter(order => inRange(order.date));
    const revenue = salesInRange.reduce((sum, order) => sum + order.total, 0);
    const expense = purchaseInRange.reduce((sum, order) => sum + order.total, 0);
    const records = []
      .concat(salesInRange.map(order => ({
        key: order.code,
        date: order.date,
        type: '收入',
        amount: order.total,
        ref: order.code,
      })))
      .concat(purchaseInRange.map(order => ({
        key: order.code,
        date: order.date,
        type: '支出',
        amount: order.total,
        ref: order.code,
      })))
      .sort((a, b) => a.date.localeCompare(b.date));
    return { revenue, expense, records };
  }

  renderSupplierModule() {
    const { suppliers } = this.state;
    const columns = [
      { title: '供应商编号', dataIndex: 'id', width: 140 },
      { title: '供应商名称', dataIndex: 'name' },
      { title: '等级', dataIndex: 'level', width: 80, render: value => <Tag color="blue">{value}</Tag> },
      { title: '联系人', dataIndex: 'contact', width: 100 },
      { title: '电话', dataIndex: 'phone', width: 140 },
      { title: '状态', dataIndex: 'status', width: 100, render: value => (
        <Badge status={value === '合作中' ? 'success' : 'warning'} text={value} />
      ) },
      {
        title: '操作',
        width: 120,
        render: (_, record) => (
          <Button size="small" onClick={() => this.openSupplierDetail(record)}>详情</Button>
        ),
      },
    ];
    return (
      <Card title="供应商列表" bordered={false}>
        <Table
          rowKey="id"
          columns={columns}
          dataSource={suppliers}
          pagination={{ pageSize: 5 }}
        />
      </Card>
    );
  }

  renderProductModule() {
    const { products, editingProductId, editingShortName } = this.state;
    const columns = [
      { title: '商品编号', dataIndex: 'id', width: 130 },
      { title: '商品名称', dataIndex: 'name' },
      {
        title: '简称',
        dataIndex: 'shortName',
        width: 160,
        render: (text, record) => {
          if (editingProductId === record.id) {
            return (
              <Input
                value={editingShortName}
                onChange={this.handleShortNameChange}
                style={{ width: 120 }}
              />
            );
          }
          return text || '-';
        },
      },
      { title: '分类', dataIndex: 'category', width: 120 },
      { title: '单位', dataIndex: 'unit', width: 80 },
      {
        title: '参考售价',
        dataIndex: 'price',
        width: 120,
        render: value => formatCurrency(value),
      },
      {
        title: '供应商',
        dataIndex: 'supplierId',
        width: 160,
        render: value => this.getSupplierName(value),
      },
      {
        title: '操作',
        width: 200,
        render: (_, record) => {
          if (editingProductId === record.id) {
            return (
              <span>
                <Button size="small" type="primary" onClick={this.saveShortName}>保存</Button>
                <Button size="small" onClick={this.cancelEditShortName} style={{ marginLeft: 8 }}>
                  取消
                </Button>
              </span>
            );
          }
          return (
            <span>
              <Button size="small" onClick={() => this.openProductDetail(record)}>详情</Button>
              <Button
                size="small"
                onClick={() => this.startEditShortName(record)}
                style={{ marginLeft: 8 }}
              >
                编辑简称
              </Button>
            </span>
          );
        },
      },
    ];
    return (
      <Card title="商品列表" bordered={false}>
        <Alert
          type="info"
          showIcon
          message="提示"
          description="点击“编辑简称”可快速调整展示名称。"
          style={{ marginBottom: 16 }}
        />
        <Table
          rowKey="id"
          columns={columns}
          dataSource={products}
          pagination={{ pageSize: 5 }}
        />
      </Card>
    );
  }

  renderSalesModule() {
    const salesOrders = this.getFilteredSalesOrders();
    const columns = [
      { title: '销售单号', dataIndex: 'code', width: 150 },
      { title: '客户', dataIndex: 'customer' },
      { title: '渠道', dataIndex: 'channel', width: 120 },
      { title: '日期', dataIndex: 'date', width: 120 },
      { title: '状态', dataIndex: 'status', width: 100, render: value => (
        <Tag color={value === '已完成' ? 'green' : 'blue'}>{value}</Tag>
      ) },
      { title: '金额', dataIndex: 'total', width: 120, render: value => formatCurrency(value) },
      {
        title: '操作',
        width: 120,
        render: (_, record) => (
          <Button size="small" onClick={() => this.openSalesDetail(record)}>详情</Button>
        ),
      },
    ];
    return (
      <Card title="销售单列表" bordered={false}>
        <Row gutter={16} style={{ marginBottom: 16 }}>
          <Col span={12}>
            <Input.Search
              placeholder="搜索销售单号或客户"
              onSearch={this.handleSalesSearch}
              onChange={e => this.handleSalesSearch(e.target.value)}
            />
          </Col>
          <Col span={12} style={{ textAlign: 'right' }}>
            <Upload
              accept=".csv,.xlsx,.xls,.txt"
              showUploadList={false}
              beforeUpload={this.handleSalesImport}
            >
              <Button icon="upload">Excel 导入</Button>
            </Upload>
          </Col>
        </Row>
        <Table
          rowKey="id"
          columns={columns}
          dataSource={salesOrders}
          pagination={{ pageSize: 5 }}
        />
      </Card>
    );
  }

  renderPurchaseModule() {
    const { purchaseOrders, purchaseText, purchaseSupplierId, purchaseRecognizedItems, suppliers } = this.state;
    const columns = [
      { title: '采购单号', dataIndex: 'code', width: 150 },
      { title: '供应商', dataIndex: 'supplierName' },
      { title: '日期', dataIndex: 'date', width: 120 },
      { title: '状态', dataIndex: 'status', width: 100, render: value => (
        <Tag color={value === '已入库' ? 'green' : 'gold'}>{value}</Tag>
      ) },
      { title: '金额', dataIndex: 'total', width: 120, render: value => formatCurrency(value) },
      {
        title: '操作',
        width: 120,
        render: (_, record) => (
          <Button size="small" onClick={() => this.openPurchaseDetail(record)}>详情</Button>
        ),
      },
    ];
    return (
      <div>
        <Card title="文本智能识别" bordered={false} style={{ marginBottom: 16 }}>
          <Row gutter={16}>
            <Col span={14}>
              <TextArea
                value={purchaseText}
                onChange={this.handlePurchaseTextChange}
                rows={4}
                placeholder="输入格式示例：A4纸 20；深烘豆*15"
              />
            </Col>
            <Col span={10}>
              <div style={{ marginBottom: 12 }}>
                <span style={{ marginRight: 8 }}>供应商</span>
                <Select
                  value={purchaseSupplierId}
                  style={{ width: 220 }}
                  onChange={this.handlePurchaseSupplierChange}
                >
                  {suppliers.map(item => (
                    <Option key={item.id} value={item.id}>{item.name}</Option>
                  ))}
                </Select>
              </div>
              <div>
                <Button type="primary" onClick={this.recognizePurchaseText}>识别文本</Button>
                <Button style={{ marginLeft: 8 }} onClick={this.createPurchaseOrder}>
                  生成采购单
                </Button>
              </div>
            </Col>
          </Row>
          <Divider />
          <Table
            rowKey="id"
            size="small"
            pagination={false}
            dataSource={purchaseRecognizedItems}
            columns={[
              { title: '商品', dataIndex: 'name' },
              { title: '数量', dataIndex: 'quantity', width: 120 },
              { title: '参考单价', dataIndex: 'price', width: 140, render: value => formatCurrency(value) },
            ]}
            locale={{ emptyText: '识别结果将在此处展示' }}
          />
        </Card>
        <Card title="采购单列表" bordered={false}>
          <Table
            rowKey="id"
            columns={columns}
            dataSource={purchaseOrders}
            pagination={{ pageSize: 5 }}
          />
        </Card>
      </div>
    );
  }

  renderInventoryModule() {
    const products = this.getFilteredInventory();
    const columns = [
      { title: '商品', dataIndex: 'name' },
      { title: '简称', dataIndex: 'shortName', width: 120 },
      { title: '在库', dataIndex: 'inStock', width: 100 },
      { title: '在途', dataIndex: 'inTransit', width: 100 },
      { title: '缺货', dataIndex: 'shortage', width: 100, render: value => (
        value > 0 ? <Tag color="red">{value}</Tag> : <Tag color="green">0</Tag>
      ) },
      {
        title: '状态',
        width: 120,
        render: (_, record) => {
          if (record.shortage > 0) {
            return <Badge status="error" text="缺货" />;
          }
          if (record.inTransit > 0) {
            return <Badge status="processing" text="补货中" />;
          }
          return <Badge status="success" text="充足" />;
        },
      },
    ];
    return (
      <Card title="库存查询" bordered={false}>
        <Row gutter={16} style={{ marginBottom: 16 }}>
          <Col span={12}>
            <Input
              placeholder="输入商品名称或简称"
              value={this.state.inventorySearch}
              onChange={this.updateInventorySearch}
            />
          </Col>
        </Row>
        <Table
          rowKey="id"
          columns={columns}
          dataSource={products}
          pagination={{ pageSize: 5 }}
        />
      </Card>
    );
  }

  renderFinanceModule() {
    const summary = this.getFinanceSummary();
    const net = summary.revenue - summary.expense;
    return (
      <Card title="财务统计" bordered={false}>
        <Row gutter={16} style={{ marginBottom: 16 }}>
          <Col span={12}>
            <RangePicker value={this.state.financeRange} onChange={this.handleFinanceRangeChange} />
          </Col>
        </Row>
        <Row gutter={16} style={{ marginBottom: 16 }}>
          <Col span={8}>
            <Card>
              <h3>收入</h3>
              <div style={{ fontSize: 24, color: '#3f8600' }}>{formatCurrency(summary.revenue)}</div>
            </Card>
          </Col>
          <Col span={8}>
            <Card>
              <h3>支出</h3>
              <div style={{ fontSize: 24, color: '#cf1322' }}>{formatCurrency(summary.expense)}</div>
            </Card>
          </Col>
          <Col span={8}>
            <Card>
              <h3>净额</h3>
              <div style={{ fontSize: 24, color: net >= 0 ? '#3f8600' : '#cf1322' }}>
                {formatCurrency(net)}
              </div>
            </Card>
          </Col>
        </Row>
        <Alert
          type="info"
          showIcon
          message="现金流明细"
          description="展示所选时间范围内的收入与支出记录。"
          style={{ marginBottom: 16 }}
        />
        <Table
          rowKey="key"
          size="small"
          dataSource={summary.records}
          columns={[
            { title: '日期', dataIndex: 'date', width: 120 },
            { title: '类型', dataIndex: 'type', width: 100, render: value => (
              <Tag color={value === '收入' ? 'green' : 'red'}>{value}</Tag>
            ) },
            { title: '金额', dataIndex: 'amount', width: 120, render: value => formatCurrency(value) },
            { title: '关联单据', dataIndex: 'ref' },
          ]}
          pagination={{ pageSize: 6 }}
          locale={{ emptyText: '请选择时间范围查看统计数据' }}
        />
      </Card>
    );
  }

  renderSupplierDetailModal() {
    const { supplierDetailVisible, selectedSupplier } = this.state;
    if (!selectedSupplier) {
      return null;
    }
    return (
      <Modal
        title={`供应商详情 - ${selectedSupplier.name}`}
        visible={supplierDetailVisible}
        onCancel={this.closeSupplierDetail}
        footer={null}
        width={720}
      >
        <Row gutter={16}>
          <Col span={12}><strong>供应商编号：</strong>{selectedSupplier.id}</Col>
          <Col span={12}><strong>等级：</strong>{selectedSupplier.level}</Col>
        </Row>
        <Row gutter={16} style={{ marginTop: 12 }}>
          <Col span={12}><strong>联系人：</strong>{selectedSupplier.contact}</Col>
          <Col span={12}><strong>电话：</strong>{selectedSupplier.phone}</Col>
        </Row>
        <Row gutter={16} style={{ marginTop: 12 }}>
          <Col span={12}><strong>城市：</strong>{selectedSupplier.city}</Col>
          <Col span={12}><strong>状态：</strong>{selectedSupplier.status}</Col>
        </Row>
        <Divider />
        <div><strong>地址：</strong>{selectedSupplier.address}</div>
        <div style={{ marginTop: 8 }}><strong>备注：</strong>{selectedSupplier.remark}</div>
      </Modal>
    );
  }

  renderProductDetailModal() {
    const { productDetailVisible, selectedProduct } = this.state;
    if (!selectedProduct) {
      return null;
    }
    return (
      <Modal
        title={`商品详情 - ${selectedProduct.name}`}
        visible={productDetailVisible}
        onCancel={this.closeProductDetail}
        footer={null}
        width={720}
      >
        <Row gutter={16}>
          <Col span={12}><strong>商品编号：</strong>{selectedProduct.id}</Col>
          <Col span={12}><strong>简称：</strong>{selectedProduct.shortName}</Col>
        </Row>
        <Row gutter={16} style={{ marginTop: 12 }}>
          <Col span={12}><strong>分类：</strong>{selectedProduct.category}</Col>
          <Col span={12}><strong>单位：</strong>{selectedProduct.unit}</Col>
        </Row>
        <Row gutter={16} style={{ marginTop: 12 }}>
          <Col span={12}><strong>供应商：</strong>{this.getSupplierName(selectedProduct.supplierId)}</Col>
          <Col span={12}><strong>参考售价：</strong>{formatCurrency(selectedProduct.price)}</Col>
        </Row>
        <Divider />
        <Row gutter={16}>
          <Col span={8}><strong>在库：</strong>{selectedProduct.inStock}</Col>
          <Col span={8}><strong>在途：</strong>{selectedProduct.inTransit}</Col>
          <Col span={8}><strong>缺货：</strong>{selectedProduct.shortage}</Col>
        </Row>
      </Modal>
    );
  }

  renderSalesDetailModal() {
    const { salesDetailVisible, selectedSalesOrder } = this.state;
    if (!selectedSalesOrder) {
      return null;
    }
    const columns = [
      { title: '商品', dataIndex: 'name' },
      { title: '数量', dataIndex: 'quantity', width: 120 },
      {
        title: '销售价',
        dataIndex: 'price',
        width: 160,
        render: (value, record) => (
          <InputNumber
            min={0}
            value={value}
            onChange={nextValue => this.handleSalesPriceChange(selectedSalesOrder.id, record.id, nextValue)}
          />
        ),
      },
      { title: '小计', width: 120, render: (_, record) => formatCurrency(record.quantity * record.price) },
    ];
    return (
      <Modal
        title={`销售单详情 - ${selectedSalesOrder.code}`}
        visible={salesDetailVisible}
        onCancel={this.closeSalesDetail}
        footer={null}
        width={860}
      >
        <Row gutter={16}>
          <Col span={12}><strong>客户：</strong>{selectedSalesOrder.customer}</Col>
          <Col span={12}><strong>日期：</strong>{selectedSalesOrder.date}</Col>
        </Row>
        <Row gutter={16} style={{ marginTop: 12 }}>
          <Col span={12}><strong>渠道：</strong>{selectedSalesOrder.channel}</Col>
          <Col span={12}><strong>状态：</strong>{selectedSalesOrder.status}</Col>
        </Row>
        <Divider />
        <Table
          rowKey="id"
          size="small"
          pagination={false}
          columns={columns}
          dataSource={selectedSalesOrder.items}
        />
        <Divider />
        <div style={{ textAlign: 'right', fontSize: 16 }}>
          合计：<strong>{formatCurrency(selectedSalesOrder.total)}</strong>
        </div>
      </Modal>
    );
  }

  renderPurchaseDetailModal() {
    const { purchaseDetailVisible, selectedPurchaseOrder } = this.state;
    if (!selectedPurchaseOrder) {
      return null;
    }
    const columns = [
      { title: '商品', dataIndex: 'name' },
      { title: '数量', dataIndex: 'quantity', width: 120 },
      { title: '采购价', dataIndex: 'price', width: 140, render: value => formatCurrency(value) },
      { title: '小计', width: 120, render: (_, record) => formatCurrency(record.quantity * record.price) },
    ];
    return (
      <Modal
        title={`采购单详情 - ${selectedPurchaseOrder.code}`}
        visible={purchaseDetailVisible}
        onCancel={this.closePurchaseDetail}
        footer={null}
        width={860}
      >
        <Row gutter={16}>
          <Col span={12}><strong>供应商：</strong>{selectedPurchaseOrder.supplierName}</Col>
          <Col span={12}><strong>日期：</strong>{selectedPurchaseOrder.date}</Col>
        </Row>
        <Row gutter={16} style={{ marginTop: 12 }}>
          <Col span={12}><strong>状态：</strong>{selectedPurchaseOrder.status}</Col>
          <Col span={12}><strong>金额：</strong>{formatCurrency(selectedPurchaseOrder.total)}</Col>
        </Row>
        <Divider />
        <Table
          rowKey="id"
          size="small"
          pagination={false}
          columns={columns}
          dataSource={selectedPurchaseOrder.items}
        />
      </Modal>
    );
  }

  renderActiveModule() {
    switch (this.state.activeModule) {
      case 'suppliers':
        return this.renderSupplierModule();
      case 'products':
        return this.renderProductModule();
      case 'sales':
        return this.renderSalesModule();
      case 'purchase':
        return this.renderPurchaseModule();
      case 'inventory':
        return this.renderInventoryModule();
      case 'finance':
        return this.renderFinanceModule();
      default:
        return null;
    }
  }

  render() {
    return (
      <Layout style={{ background: '#fff', minHeight: 720 }}>
        <Sider width={200} style={{ background: '#fff', borderRight: '1px solid #f0f0f0' }}>
          <div style={{ padding: '16px 24px', fontWeight: 600 }}>ERP 演示</div>
          <Menu
            mode="inline"
            selectedKeys={[this.state.activeModule]}
            onClick={this.handleMenuClick}
          >
            <Menu.Item key="suppliers">供应商</Menu.Item>
            <Menu.Item key="products">商品</Menu.Item>
            <Menu.Item key="sales">销售单</Menu.Item>
            <Menu.Item key="purchase">采购单</Menu.Item>
            <Menu.Item key="inventory">库存查询</Menu.Item>
            <Menu.Item key="finance">财务统计</Menu.Item>
          </Menu>
        </Sider>
        <Layout>
          <Content style={{ padding: 24 }}>
            {this.renderActiveModule()}
          </Content>
        </Layout>
        {this.renderSupplierDetailModal()}
        {this.renderProductDetailModal()}
        {this.renderSalesDetailModal()}
        {this.renderPurchaseDetailModal()}
      </Layout>
    );
  }
}
